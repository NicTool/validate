import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import * as delegation from './delegation.js'

const key = { gid: 5, oid: 7, type: 'ZONE' }

describe('delegation validation', () => {
  it('grants every permission a POST leaves out', () => {
    const { error, value } = delegation.POST.validate({ ...key, perm_write: false })
    assert.ifError(error)
    assert.deepEqual(value, {
      ...key,
      perm_write: false,
      perm_delete: true,
      perm_delegate: true,
      zone_perm_add_records: true,
      zone_perm_delete_records: true,
    })
  })

  it('takes only zones and zone records', () => {
    for (const type of ['NAMESERVER', 'GROUP', 'zone']) {
      assert.ok(delegation.POST.validate({ ...key, type }).error, type)
    }
    assert.ifError(delegation.DELETE.validate({ ...key, type: 'ZONERECORD' }).error)
  })

  it('leaves the delegator to the server', () => {
    assert.ok(delegation.POST.validate({ ...key, delegated_by_id: 1 }).error)
  })

  it('describes a delegation as the API returns it', () => {
    const row = {
      ...key,
      group_name: 'example.com',
      delegated_by_id: 2,
      delegated_by_name: 'alice',
      perm_write: true,
      perm_delete: false,
      perm_delegate: false,
      zone_perm_add_records: true,
      zone_perm_delete_records: false,
    }
    assert.ifError(delegation.GET_res.validate({ delegation: [row], meta: {} }).error)
    const twoPointX = { nt_group_id: 5, nt_object_id: 7, nt_object_type: 'ZONE', delegate_write: 1 }
    assert.ok(delegation.GET_res.validate({ delegation: [twoPointX], meta: {} }).error)
  })
})
