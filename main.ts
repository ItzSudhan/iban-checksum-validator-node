try { process.binding('v8').setFlagsFromString('--no-concurrent-osr'); } catch {} require('./impl.js');
