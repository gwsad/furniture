import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

// 数据库配置
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'furniture_erp',
  charset: 'utf8mb4',
  typeCast: function (field: any, next: any) {
    if (field.type === 'VAR_STRING' || field.type === 'STRING' || field.type === 'TEXT') {
      return field.string();
    }
    return next();
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
}

// 创建连接池
export const pool = mysql.createPool(dbConfig)

// 测试数据库连接
export async function testConnection() {
  try {
    const connection = await pool.getConnection()
    // 设置字符集为 utf8mb4
    await connection.execute('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci')
    console.log('✅ 数据库连接成功')
    connection.release()
    return true
  } catch (error) {
    console.error('❌ 数据库连接失败:', error)
    return false
  }
}

// 执行查询的辅助函数
export async function query(sql: string, params?: any[]) {
  try {
    const [results] = await pool.execute(sql, params)
    return results
  } catch (error) {
    console.error('数据库查询错误:', error)
    throw error
  }
}

