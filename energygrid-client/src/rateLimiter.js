class RateLimiter {
    constructor(interval) {
      this.queue = [];
      this.running = false;
      this.interval = interval;
    }
  
    enqueue(task) {
      return new Promise((resolve, reject) => {
        this.queue.push({ task, resolve, reject });
        this.run();
      });
    }
  
    async run() {
      if (this.running) return;
      this.running = true;
  
      while (this.queue.length) {
        const { task, resolve, reject } = this.queue.shift();
        try {
          resolve(await task());
        } catch (err) {
          reject(err);
        }
        await new Promise(r => setTimeout(r, this.interval));
      }
  
      this.running = false;
    }
  }
  
  module.exports = RateLimiter;
  