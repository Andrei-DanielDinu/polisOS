-- Phase 1 institution registry: initial schema.
-- Matches prisma/schema.prisma. Apply with: prisma migrate deploy.

CREATE TABLE "institutions" (
    "id" UUID NOT NULL,
    "organisationId" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "mandateSource" TEXT NOT NULL,
    "mandateSourceUri" TEXT,
    "mandateScope" TEXT NOT NULL,
    "mandateValidFrom" DATE NOT NULL,
    "mandateValidTo" DATE,
    "responsibleBody" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "verifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "institutions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "institution_ingestions" (
    "id" UUID NOT NULL,
    "institutionId" UUID NOT NULL,
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actor" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "sourceUri" TEXT,
    "method" TEXT NOT NULL,
    "outcome" TEXT NOT NULL,
    CONSTRAINT "institution_ingestions_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "institution_ingestions_institutionId_idx"
    ON "institution_ingestions"("institutionId");

ALTER TABLE "institution_ingestions"
    ADD CONSTRAINT "institution_ingestions_institutionId_fkey"
    FOREIGN KEY ("institutionId") REFERENCES "institutions"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;
