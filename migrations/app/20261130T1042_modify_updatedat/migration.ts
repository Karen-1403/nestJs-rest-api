#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/05852c996f3ebbe81ae1e5445f1ebe27dd8b8d996be8ac660e7c8ee7f2060938/contract';
import endContract from '../../snapshots/05852c996f3ebbe81ae1e5445f1ebe27dd8b8d996be8ac660e7c8ee7f2060938/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c5c22bc50386cfbc8b3d1c1a740a0c44d2fd47fb1b27d0fb76f54e21e224d158/contract';
import startContract from '../../snapshots/c5c22bc50386cfbc8b3d1c1a740a0c44d2fd47fb1b27d0fb76f54e21e224d158/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        schema: 'public',
        table: 'Employee',
        column: col('updatedAt', 'timestamptz(3)', {
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
