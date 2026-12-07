require("../env")
const mysql = require("mysql2")

const db = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "my-haven",
    // MySQL 容器时区为 Asia/Shanghai，DATETIME 存的是 +08:00 墙钟时间；
    // 这里显式按 +08:00 解析/写入，避免容器（UTC）与数据库时区不一致导致 8 小时偏移
    timezone: "+08:00",
})

module.exports = db