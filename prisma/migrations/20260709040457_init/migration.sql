/*
  Warnings:

  - You are about to drop the column `shortURL` on the `URL` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[shortID]` on the table `URL` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `shortID` to the `URL` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "URL_shortURL_key";

-- AlterTable
ALTER TABLE "URL" DROP COLUMN "shortURL",
ADD COLUMN     "shortID" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "URL_shortID_key" ON "URL"("shortID");
