<template>
  <div>
    <div class="row">
      <div class="text-subtitle2">{{ $t("Schedules") }}</div>
      <q-space />
      <q-btn
        size="sm"
        color="grey-5"
        icon="fas fa-plus"
        text-color="black"
        :label="$t('Add Schedule')"
        @click="openAddScheduleForm"
      />
    </div>
    <q-separator />

    <tactical-table
      :rows="schedules"
      :columns="columns"
      row-key="id"
      binary-state-sort
      virtual-scroll
      :rows-per-page-options="[0]"
      :loading="isLoading"
      column-select
      dense
      storage-key="schedule-table"
    >
      <template #body="{ row, cols }">
        <q-tr class="cursor-pointer" @dblclick="openEditScheduleForm(row)">
          <q-menu context-menu>
            <q-list dense style="min-width: 200px">
              <q-item
                clickable
                v-close-popup
                @click="openEditScheduleForm(row)"
              >
                <q-item-section>
                  <q-item-label>{{ $t("Edit") }}</q-item-label>
                </q-item-section>
              </q-item>

              <q-item clickable v-close-popup @click="removeSchedule(row)">
                <q-item-section>
                  <q-item-label>{{ $t("Delete") }}</q-item-label>
                </q-item-section>
              </q-item>

              <q-separator />

              <q-item clickable v-close-popup>
                <q-item-section>
                  <q-item-label>{{ $t("Close") }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-menu>

          <q-td v-for="col in cols" :key="col.id">
            {{ col.value }}
          </q-td>
        </q-tr>
      </template>
    </tactical-table>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from "vue";
import { QTableColumn, useQuasar } from "quasar";
import { useScheduleShared } from "../api";
import type { Schedule } from "../types";

// ui imports
import ScheduleForm from "./ScheduleForm.vue";
import TacticalTable from "src/core/dashboard/ui/TacticalTable.vue";
import { until } from "@vueuse/shared";
import { capitalize } from "@/utils/format";
import { t } from "@/i18n";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getAbbrevMonth(n: number) {
  return months[n - 1];
}

function getAbbrevWeekday(n: number) {
  return weekDays[n];
}

const columns: QTableColumn[] = [
  {
    name: "name",
    label: t("Name"),
    align: "left",
    field: "name",
    sortable: true,
    required: true,
  },
  {
    name: "schedule_type",
    label: t("Schedule Type"),
    align: "left",
    field: "schedule_type",
    sortable: true,
    format: (val: string) => capitalize(val),
  },
  {
    name: "run_time",
    label: t("Run Time"),
    align: "left",
    field: "run_time",
    sortable: true,
    format: (val: string) => {
      const parts = val.split(":");
      return `${parts[0]}:${parts[1]}`;
    },
  },
  {
    name: "run_time_weekdays",
    label: t("Weekdays"),
    align: "left",
    field: "run_time_weekdays",
    format: (val: number[]) => {
      if (val.length === 7) return t("Every Weekday");
      else return val.map((weekday) => getAbbrevWeekday(weekday)).join(", ");
    },
  },
  {
    name: "monthly_months_of_year",
    label: t("Months"),
    align: "left",
    field: "monthly_months_of_year",
    format: (val: number[]) => {
      if (val.length === 12) return t("Every Month");
      else {
        return val.map((month) => getAbbrevMonth(month)).join(", ");
      }
    },
  },
  {
    name: "monthly_days_of_month",
    label: t("Days of Month"),
    align: "left",
    field: "monthly_days_of_month",
    format: (val: number[]) => {
      if (val.length >= 31) return t("Every Day");
      else return val.map((day) => (day !== 32 ? day : "Last")).join(", ");
    },
  },
  {
    name: "monthly_weeks_of_month",
    label: t("Weeks of Month"),
    align: "left",
    field: "monthly_weeks_of_month",
    format: (val: number[]) => {
      if (val.length === 5) return t("Every week");
      return val
        .map((week) => {
          if (week === 1) {
            return "1st";
          } else if (week === 2) {
            return "2nd";
          } else if (week === 3) {
            return "3rd";
          } else if (week === 4) {
            return "4th";
          } else if (week === 5) {
            return "Last";
          }
        })
        .join(", ");
    },
  },
];

const $q = useQuasar();

const { schedules, getSchedules, deleteSchedule, isLoading, isError } =
  useScheduleShared;

function openEditScheduleForm(schedule: Schedule) {
  $q.dialog({
    component: ScheduleForm,
    componentProps: {
      schedule,
    },
  });
}

function openAddScheduleForm() {
  $q.dialog({
    component: ScheduleForm,
  });
}

function removeSchedule(schedule: Schedule) {
  $q.dialog({
    color: "primary",
    message:  t("Are you sure you want to delete schedule: {0}?", [schedule.name]),
    ok: {
      color: "negative",
    },
    cancel: true,
  }).onOk(async () => {
    deleteSchedule(schedule.id);
    await until(isLoading).not.toBeTruthy();
    if (isError.value) return;
  });
}

onMounted(getSchedules);
</script>
