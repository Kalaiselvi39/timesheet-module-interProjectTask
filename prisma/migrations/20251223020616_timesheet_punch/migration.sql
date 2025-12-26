-- CreateTable
CREATE TABLE "timesheet_punch" (
    "punch_id" BIGSERIAL NOT NULL,
    "emp_id" TEXT NOT NULL,
    "punch_date" DATE NOT NULL,
    "punch_in" TIME(6) NOT NULL,
    "punch_out" TIME(6),
    "session_hours" DECIMAL(6,2),
    "auto_closed" BOOLEAN NOT NULL DEFAULT false,
    "created_on" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_on" TIMESTAMP(3) NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'Active',
    "description" VARCHAR(255),

    CONSTRAINT "timesheet_punch_pkey" PRIMARY KEY ("punch_id")
);

-- CreateTable
CREATE TABLE "workedhours" (
    "entry_id" BIGSERIAL NOT NULL,
    "emp_id" VARCHAR(50) NOT NULL,
    "date" DATE NOT NULL,
    "worked_hours" DECIMAL(8,2),
    "created_on" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_on" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "timesheet_pkey" PRIMARY KEY ("entry_id")
);

-- CreateTable
CREATE TABLE "report_summary" (
    "summary_id" BIGSERIAL NOT NULL,
    "month" VARCHAR(20) NOT NULL,
    "emp_id" VARCHAR(50) NOT NULL,
    "monthly_worked_days" INTEGER NOT NULL,
    "total_hours" DECIMAL(10,2) NOT NULL,
    "generated_on" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "report_summary_pkey" PRIMARY KEY ("summary_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "timesheet_emp_id_date_key" ON "workedhours"("emp_id", "date");

-- CreateIndex
CREATE INDEX "idx_report_month" ON "report_summary"("month");

-- CreateIndex
CREATE UNIQUE INDEX "uq_report_month_emp" ON "report_summary"("month", "emp_id");
