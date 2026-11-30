#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/c5c22bc50386cfbc8b3d1c1a740a0c44d2fd47fb1b27d0fb76f54e21e224d158/contract.js';
import endContract from '../../snapshots/c5c22bc50386cfbc8b3d1c1a740a0c44d2fd47fb1b27d0fb76f54e21e224d158/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

type MigrationOperations = InstanceType<typeof Migration>['operations'];

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations(): MigrationOperations {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Employee',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: {
              codecId: 'pg/timestamptz-date@1',
              typeParams: { precision: 3 },
            },
          }),
          col('email', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'SERIAL', {
            notNull: true,
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('name', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('role', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/timestamptz-date@1',
              typeParams: { precision: 3 },
            },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Employee_role_check_003ea2a7',
            sql`"role" IN ('INTERN', 'ENGINEER', 'ADMIN')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Employee',
        constraint: 'Employee_email_key',
        columns: ['email'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
