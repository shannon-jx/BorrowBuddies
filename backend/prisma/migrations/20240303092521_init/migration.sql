/*
  Warnings:

  - You are about to drop the column `borrowerId` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `lenderId` on the `Order` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_borrowerId_fkey";

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_lenderId_fkey";

-- DropIndex
DROP INDEX "Order_borrowerId_idx";

-- DropIndex
DROP INDEX "Order_lenderId_idx";

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "borrowerId",
DROP COLUMN "lenderId";
