const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const { incrementDechetByType } = require('./controllers/dechet.Controller');

function startSerialPort() {
    // Remplace 'COM3' par ton port réel (Linux ex: '/dev/ttyUSB0')
    const port = new SerialPort({
        path: 'COM6',
        baudRate: 9600,
    });

    const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

    parser.on('data', (line) => {
        const dechet = line.trim().toLowerCase();
        console.log("♻️ Déchet détecté :", dechet);
        incrementDechetByType(dechet);
    });

    port.on('error', (err) => {
        console.error('Erreur port série:', err);
    });
}

module.exports = { startSerialPort };
