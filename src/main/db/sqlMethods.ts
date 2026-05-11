import { db } from './index'

export const findAll = (sql: string) => {
  return db().prepare(sql).all()
}

export const findOne = (sql: string) => {
  return db().prepare(sql).get()
}

export const insert = (sql: string, params: Record<string, any>) => {
  return db().prepare(sql).run(params)
}

export const updated = (sql: string, params: Record<string, any>) => {
  return db().prepare(sql).run(params).lastInsertRowid
}

export const del = (sql: string, params: Record<string, any>) => {
  return db().prepare(sql).run(params).changes
}
