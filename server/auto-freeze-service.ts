import { storage } from "./storage";

class AutoFreezeService {
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning = false;
  
  // Check for QR codes to freeze every 24 hours
  private readonly CHECK_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  start() {
    if (this.isRunning) {
      console.log('Auto-freeze service is already running');
      return;
    }

    console.log('Starting auto-freeze service...');
    this.isRunning = true;
    
    // Delay initial run by 30 seconds to let the database properly initialize
    setTimeout(() => {
      this.runAutoFreeze();
    }, 30000);
    
    // Set up interval to check every 24 hours
    this.intervalId = setInterval(() => {
      this.runAutoFreeze();
    }, this.CHECK_INTERVAL);
    
    console.log(`Auto-freeze service started. First check in 30 seconds, then every 24 hours.`);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log('Auto-freeze service stopped');
  }

  async runAutoFreeze() {
    try {
      console.log('Running auto-freeze check...');
      
      // Get QR codes that should be frozen (older than 30 days, auto-freeze enabled, not already frozen)
      const qrCodesToFreeze = await storage.getQrCodesForAutoFreeze();
      
      console.log(`Found ${qrCodesToFreeze.length} QR codes eligible for auto-freeze`);
      
      let frozenCount = 0;
      
      for (const qrCode of qrCodesToFreeze) {
        try {
          // Freeze the QR code
          const success = await storage.freezeQrCode(qrCode.id, 'automatic');
          
          if (success) {
            frozenCount++;
            console.log(`Auto-frozen QR code: ${qrCode.name} (${qrCode.id})`);
            
            // Create notification for user about frozen QR code
            await storage.createNotification({
              title: "QR Code Automatically Frozen",
              message: `Your QR code "${qrCode.name}" has been automatically frozen after 30 days of inactivity. Contact an admin to unfreeze it.`,
              type: "warning",
              userId: qrCode.userId,
              isGlobal: false,
              isRead: false
            });
            
            console.log(`Notification sent to user ${qrCode.userId} for frozen QR code ${qrCode.name}`);
          } else {
            console.error(`Failed to freeze QR code: ${qrCode.name} (${qrCode.id})`);
          }
        } catch (error) {
          console.error(`Error freezing QR code ${qrCode.id}:`, error);
        }
      }
      
      console.log(`Auto-freeze check completed. ${frozenCount} QR codes frozen.`);
      
      // Also check for QR codes that should be automatically unfrozen
      await this.runAutoUnfreeze();
      
    } catch (error) {
      console.error('Error in auto-freeze service:', error);
    }
  }
  
  async runAutoUnfreeze() {
    try {
      console.log('Checking for QR codes to auto-unfreeze...');
      
      // Get frozen QR codes that have an unfreezeAt date that has passed
      const frozenQrCodes = await storage.getFrozenQrCodes();
      const now = new Date();
      
      let unfrozenCount = 0;
      
      for (const qrCode of frozenQrCodes) {
        if (qrCode.unfreezeAt && new Date(qrCode.unfreezeAt) <= now) {
          try {
            const success = await storage.unfreezeQrCode(qrCode.id);
            
            if (success) {
              unfrozenCount++;
              console.log(`Auto-unfrozen QR code: ${qrCode.name} (${qrCode.id})`);
              
              // Create notification for user about unfrozen QR code
              await storage.createNotification({
                title: "QR Code Automatically Unfrozen",
                message: `Your QR code "${qrCode.name}" has been automatically unfrozen as scheduled.`,
                type: "success",
                userId: qrCode.userId,
                isGlobal: false,
                isRead: false
              });
              
              console.log(`Notification sent to user ${qrCode.userId} for unfrozen QR code ${qrCode.name}`);
            } else {
              console.error(`Failed to unfreeze QR code: ${qrCode.name} (${qrCode.id})`);
            }
          } catch (error) {
            console.error(`Error unfreezing QR code ${qrCode.id}:`, error);
          }
        }
      }
      
      console.log(`Auto-unfreeze check completed. ${unfrozenCount} QR codes unfrozen.`);
      
    } catch (error) {
      console.error('Error in auto-unfreeze check:', error);
    }
  }

  // Method to manually trigger auto-freeze (useful for testing)
  async manualTrigger() {
    if (!this.isRunning) {
      console.log('Auto-freeze service is not running. Starting service first.');
      this.start();
    }
    
    await this.runAutoFreeze();
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      checkInterval: this.CHECK_INTERVAL,
      nextCheck: this.intervalId ? new Date(Date.now() + this.CHECK_INTERVAL) : null
    };
  }
}

// Create and export a singleton instance
export const autoFreezeService = new AutoFreezeService();

// Auto-start the service when the module is imported
if (process.env.NODE_ENV !== 'test') {
  autoFreezeService.start();
}