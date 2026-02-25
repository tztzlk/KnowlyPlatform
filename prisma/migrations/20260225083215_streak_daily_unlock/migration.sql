-- AlterTable
ALTER TABLE "RoadmapStage" ADD COLUMN     "isUnlocked" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "UserProfile" ADD COLUMN     "dailyTasksDate" TIMESTAMP(3),
ADD COLUMN     "streakCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "streakLastDate" TIMESTAMP(3),
ADD COLUMN     "todayTaskIds" JSONB;
