import Joi from 'joi'

import * as shared from './shared.js'

// NicTool 2 gives NAMESERVER and GROUP delegations no effect
const objectType = Joi.string().valid('ZONE', 'ZONERECORD')

const permBool = Joi.boolean().default(true)

const delegationPerms = {
  perm_write: permBool,
  perm_delete: permBool,
  perm_delegate: permBool,
  zone_perm_add_records: permBool,
  zone_perm_delete_records: permBool,
}

const delegationObj = Joi.object({
  gid: shared.uint32.required(),
  group_name: Joi.string().allow(''),
  oid: shared.uint32.required(),
  type: objectType.required(),
  delegated_by_id: shared.uint32.allow(null),
  delegated_by_name: Joi.string().allow('', null),
  perm_write: Joi.boolean(),
  perm_delete: Joi.boolean(),
  perm_delegate: Joi.boolean(),
  zone_perm_add_records: Joi.boolean(),
  zone_perm_delete_records: Joi.boolean(),
})

export const POST = Joi.object({
  gid: shared.uint32.required(),
  oid: shared.uint32.required(),
  type: objectType.required(),
  ...delegationPerms,
})

export const GET_req = Joi.object({
  gid: shared.uint32,
  oid: shared.uint32,
  type: objectType,
})

export const GET_res = Joi.object({
  delegation: Joi.array().items(delegationObj),
  meta: shared.meta,
})

export const PUT = Joi.object({
  gid: shared.uint32.required(),
  oid: shared.uint32.required(),
  type: objectType.required(),
  perm_write: Joi.boolean(),
  perm_delete: Joi.boolean(),
  perm_delegate: Joi.boolean(),
  zone_perm_add_records: Joi.boolean(),
  zone_perm_delete_records: Joi.boolean(),
})

export const DELETE = Joi.object({
  gid: shared.uint32.required(),
  oid: shared.uint32.required(),
  type: objectType.required(),
})
