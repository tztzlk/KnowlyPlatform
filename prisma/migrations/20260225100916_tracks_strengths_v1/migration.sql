-- AlterTable
ALTER TABLE "Roadmap" ADD COLUMN     "trackId" TEXT;

-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "createdFromTemplateId" TEXT,
ADD COLUMN     "skillsJson" JSONB;

-- AlterTable
ALTER TABLE "UserProfile" ADD COLUMN     "selectedTrackId" TEXT,
ADD COLUMN     "workStyleJson" JSONB;

-- CreateTable
CREATE TABLE "Track" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "segment" "Segment" NOT NULL DEFAULT 'student',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "weightsJson" JSONB NOT NULL,
    "skillsJson" JSONB NOT NULL,

    CONSTRAINT "Track_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrackTaskTemplate" (
    "id" TEXT NOT NULL,
    "trackId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "estimatedMin" INTEGER NOT NULL,
    "difficulty" INTEGER NOT NULL,
    "skillsJson" JSONB NOT NULL,
    "outcomeDelta" INTEGER NOT NULL,
    "order" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TrackTaskTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrackProjectTemplate" (
    "id" TEXT NOT NULL,
    "trackId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "expectedOutput" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TrackProjectTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Track_slug_key" ON "Track"("slug");

-- CreateIndex
CREATE INDEX "TrackTaskTemplate_trackId_order_idx" ON "TrackTaskTemplate"("trackId", "order");

-- CreateIndex
CREATE INDEX "TrackProjectTemplate_trackId_order_idx" ON "TrackProjectTemplate"("trackId", "order");

-- CreateIndex
CREATE INDEX "Roadmap_trackId_idx" ON "Roadmap"("trackId");

-- CreateIndex
CREATE INDEX "UserProfile_selectedTrackId_idx" ON "UserProfile"("selectedTrackId");

-- AddForeignKey
ALTER TABLE "TrackTaskTemplate" ADD CONSTRAINT "TrackTaskTemplate_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES "Track"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrackProjectTemplate" ADD CONSTRAINT "TrackProjectTemplate_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES "Track"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserProfile" ADD CONSTRAINT "UserProfile_selectedTrackId_fkey" FOREIGN KEY ("selectedTrackId") REFERENCES "Track"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Roadmap" ADD CONSTRAINT "Roadmap_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES "Track"("id") ON DELETE SET NULL ON UPDATE CASCADE;
