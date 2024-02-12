-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('AVAILABLE', 'STILL_LOOKING', 'ON_LOAN');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "phone" BIGINT NOT NULL,
    "address" TEXT NOT NULL,
    "postalCode" INTEGER NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "creationDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "profilePicture" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LenderListing" (
    "id" SERIAL NOT NULL,
    "itemName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "pricePerDay" INTEGER NOT NULL,
    "status" "ListingStatus" NOT NULL DEFAULT 'AVAILABLE',
    "creationDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lenderId" INTEGER NOT NULL,

    CONSTRAINT "LenderListing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BorrowerListing" (
    "id" SERIAL NOT NULL,
    "itemName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "pricePerDay" INTEGER NOT NULL,
    "status" "ListingStatus" NOT NULL DEFAULT 'STILL_LOOKING',
    "creationDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lenderId" INTEGER NOT NULL,

    CONSTRAINT "BorrowerListing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_BorrowerListingToCategory" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_CategoryToLenderListing" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "_BorrowerListingToCategory_AB_unique" ON "_BorrowerListingToCategory"("A", "B");

-- CreateIndex
CREATE INDEX "_BorrowerListingToCategory_B_index" ON "_BorrowerListingToCategory"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_CategoryToLenderListing_AB_unique" ON "_CategoryToLenderListing"("A", "B");

-- CreateIndex
CREATE INDEX "_CategoryToLenderListing_B_index" ON "_CategoryToLenderListing"("B");

-- AddForeignKey
ALTER TABLE "LenderListing" ADD CONSTRAINT "LenderListing_lenderId_fkey" FOREIGN KEY ("lenderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BorrowerListing" ADD CONSTRAINT "BorrowerListing_lenderId_fkey" FOREIGN KEY ("lenderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BorrowerListingToCategory" ADD CONSTRAINT "_BorrowerListingToCategory_A_fkey" FOREIGN KEY ("A") REFERENCES "BorrowerListing"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BorrowerListingToCategory" ADD CONSTRAINT "_BorrowerListingToCategory_B_fkey" FOREIGN KEY ("B") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToLenderListing" ADD CONSTRAINT "_CategoryToLenderListing_A_fkey" FOREIGN KEY ("A") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToLenderListing" ADD CONSTRAINT "_CategoryToLenderListing_B_fkey" FOREIGN KEY ("B") REFERENCES "LenderListing"("id") ON DELETE CASCADE ON UPDATE CASCADE;
