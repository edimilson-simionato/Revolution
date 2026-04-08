function now() {
    return new Date().toISOString();
}

function write(level, message, meta) {
    const line = {
        ts: now(),
        level,
        message,
        ...(meta ? { meta } : {}),
    };

    // JSON é ótimo para produção: grep, ELK, Loki etc.
    console.log(JSON.stringify(line));
}

module.exports = {
    info: (message, meta) => write('INFO', message, meta),
    warn: (message, meta) => write('WARN', message, meta),
    error: (message, meta) => write('ERROR', message, meta),
    debug: (message, meta) => {
        if (process.env.LOG_LEVEL === 'debug') write('DEBUG', message, meta);
    },
};
