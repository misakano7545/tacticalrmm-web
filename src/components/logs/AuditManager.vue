<template>
  <q-card>
    <q-bar v-if="modal">
      <q-btn @click="search" class="q-mr-sm" dense flat push icon="refresh" />
      <q-space />{{ $t("Audit Manager") }}<q-space />
      <q-btn dense flat icon="close" v-close-popup>
        <q-tooltip class="bg-white text-primary">{{ $t("Close") }}</q-tooltip>
      </q-btn>
    </q-bar>
    <q-table
      @request="onRequest"
      :title="modal ? $t('Audit Logs') : ''"
      :rows="auditLogs"
      :columns="columns"
      class="tabs-tbl-sticky"
      :table-class="{
        'table-bgcolor': !$q.dark.isActive,
        'table-bgcolor-dark': $q.dark.isActive,
      }"
      :style="{
        'max-height': tabHeight ? tabHeight : `${$q.screen.height - 33}px`,
      }"
      row-key="id"
      dense
      binary-state-sort
      v-model:pagination="pagination"
      :rows-per-page-options="[25, 50, 100, 500, 1000]"
      :no-data-label="tableNoDataText"
      @row-click="openAuditDetail"
      virtual-scroll
      :loading="loading"
    >
      <template v-slot:top>
        <q-btn
          v-if="agent"
          class="q-pr-sm"
          dense
          flat
          push
          @click="search"
          icon="refresh"
        />
        <q-option-group
          v-if="!agent"
          class="q-pr-sm"
          v-model="filterType"
          :options="filterTypeOptions"
          color="primary"
        />
        <tactical-dropdown
          v-if="filterType === 'agents' && !agent"
          class="q-pr-sm"
          style="width: 200px"
          v-model="agentFilter"
          :options="agentOptions"
          :label="$t('Agent')"
          clearable
          mapOptions
          multiple
          filled
          filterable
        />
        <tactical-dropdown
          v-if="filterType === 'clients' && !agent"
          class="q-pr-sm"
          style="width: 200px"
          v-model="clientFilter"
          :options="clientOptions"
          :label="$t('Clients')"
          clearable
          multiple
          filled
          mapOptions
          filterable
        />
        <tactical-dropdown
          class="q-pr-sm"
          style="width: 200px"
          v-model="userFilter"
          :options="userOptions"
          :label="$t('Users')"
          clearable
          filled
          multiple
        />
        <tactical-dropdown
          class="q-pr-sm"
          style="width: 200px"
          v-model="actionFilter"
          :options="actionOptions"
          :label="$t('Action')"
          clearable
          filled
          multiple
          mapOptions
        />
        <tactical-dropdown
          class="q-pr-sm"
          style="width: 200px"
          v-if="!agent"
          v-model="objectFilter"
          :options="objectOptions"
          :label="$t('Object')"
          clearable
          filled
          multiple
          mapOptions
        />
        <tactical-dropdown
          class="q-pr-sm"
          style="width: 200px"
          v-model="timeFilter"
          :options="timeOptions"
          :label="$t('Time')"
          filled
          mapOptions
        />
        <q-btn v-if="!agent" color="primary" :label="$t('Search')" @click="search" />

        <q-space />
        <export-table-btn :data="auditLogs" :columns="columns" />
      </template>
      <template v-slot:body-cell-action="props">
        <q-td :props="props">
          <div>
            <q-badge
              :color="formatActionColor(props.value)"
              :label="props.value"
            />
          </div>
        </q-td>
      </template>
      <template v-slot:body-cell-client="props">
        <q-td :props="props">
          <span v-if="props.value">{{ props.value.client_name }}</span>
        </q-td>
      </template>
      <template v-slot:body-cell-site="props">
        <q-td :props="props">
          <span v-if="props.value">{{ props.value.name }}</span>
        </q-td>
      </template>

      <template v-slot:body-cell-entry_time="props">
        <q-td :props="props">
          {{ formatDate(props.value) }}
        </q-td>
      </template>
    </q-table>
  </q-card>
</template>

<script>
// composition imports
import { ref, computed, watch, onMounted } from "vue";
import { useStore } from "vuex";
import { useClientDropdown } from "@/composables/clients";
import { useAgentDropdown } from "@/composables/agents";
import { useUserDropdown } from "@/composables/accounts";
import { useQuasar } from "quasar";
import { fetchAuditLog } from "@/api/logs";
import { formatTableColumnText } from "@/utils/format";

// ui imported
import AuditLogDetailModal from "@/components/logs/AuditLogDetailModal.vue";
import ExportTableBtn from "@/components/ui/ExportTableBtn.vue";
import TacticalDropdown from "@/components/ui/TacticalDropdown.vue";
import { t } from "@/i18n";

// static data
const columns = [
  {
    name: "entry_time",
    label: t("Time"),
    field: "entry_time",
    align: "left",
    sortable: true,
  },
  {
    name: "username",
    label: t("Username"),
    field: "username",
    align: "left",
    sortable: true,
  },
  {
    name: "agent",
    label: t("Agent"),
    field: "agent",
    align: "left",
    sortable: true,
  },
  {
    name: "client",
    label: t("Client"),
    field: "site",
    align: "left",
    sortable: true,
  },
  { name: "site", label: t("Site"), field: "site", align: "left", sortable: true },
  {
    name: "action",
    label: t("Action"),
    field: "action",
    align: "left",
    sortable: true,
    format: (val) => formatTableColumnText(val),
  },
  {
    name: "object_type",
    label: t("Object"),
    field: "object_type",
    align: "left",
    sortable: true,
    format: (val) => formatTableColumnText(val),
  },
  {
    name: "message",
    label: t("Message"),
    field: "message",
    align: "left",
    sortable: true,
  },
  {
    name: "client_ip",
    label: t("Client IP"),
    field: "ip_address",
    align: "left",
    sortable: true,
  },
];

const agentActionOptions = [
  { value: "add", label: t("Add Object") },
  { value: "modify", label: t("Modify Object") },
  { value: "execute_command", label: t("Execute Command") },
  { value: "execute_script", label: t("Execute Script") },
  { value: "remote_session", label: t("Remote Session") },
  { value: "file_transfer", label: t("File Transfer") },
  { value: "url_action", label: t("URL Action") },
];

const actionOptions = [
  { value: "agent_install", label: t("Agent Installs") },
  { value: "bulk_action", label: t("Bulk Actions") },
  { value: "delete", label: t("Delete Object") },
  { value: "failed_login", label: t("Failed User login") },
  { value: "login", label: t("User Login") },
  { value: "modify", label: t("Modify Object") },
  { value: "task_run", label: t("Task Run Results") },
];

const objectOptions = [
  { value: "agent", label: t("Agent") },
  { value: "automatedtask", label: t("Automated Task") },
  { value: "bulk", label: t("Bulk Actions") },
  { value: "coresettings", label: t("Core Settings") },
  { value: "check", label: t("Check") },
  { value: "client", label: t("Client") },
  { value: "policy", label: t("Policy") },
  { value: "site", label: t("Site") },
  { value: "script", label: t("Script") },
  { value: "user", label: t("User") },
  { value: "winupdatepolicy", label: t("Patch Policy") },
  { value: "alerttemplate", label: t("Alert Template") },
  { value: "role", label: t("Role") },
  { value: "urlaction", label: t("URL Action") },
  { value: "keystore", label: t("Global Key Store") },
  { value: "customfield", label: t("Custom Field") },
  { value: "schedule", label: t("Schedule") },
  { value: "reportschedule", label: t("Report Schedule") },
];

const timeOptions = [
  { value: 1, label: t("1 Day Ago") },
  { value: 7, label: t("1 Week Ago") },
  { value: 30, label: t("30 Days Ago") },
  { value: 90, label: t("3 Months Ago") },
  { value: 180, label: t("6 Months Ago") },
  { value: 365, label: t("1 Year Ago") },
  { value: 0, label: t("Everything") },
];

const filterTypeOptions = [
  {
    label: t("Clients"),
    value: "clients",
  },
  {
    label: t("Agents"),
    value: "agents",
  },
];

export default {
  name: "AuditManager",
  components: { TacticalDropdown, ExportTableBtn },
  props: {
    agent: String,
    tabHeight: String,
    modal: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    // setup vuex
    const store = useStore();
    const formatDate = computed(() => store.getters.formatDate);
    const dash_positive_color = computed(() => store.state.dash_positive_color);
    const dash_negative_color = computed(() => store.state.dash_negative_color);
    const dash_warning_color = computed(() => store.state.dash_warning_color);

    // setup dropdowns
    const { clientOptions, getClientOptions } = useClientDropdown();
    const { agentOptions, getAgentOptions } = useAgentDropdown();
    const { userOptions, getUserOptions } = useUserDropdown();

    // setup main audit log functionality
    const auditLogs = ref([]);
    const agentFilter = ref(null);
    const userFilter = ref(null);
    const actionFilter = ref(null);
    const clientFilter = ref(null);
    const objectFilter = ref(null);
    const timeFilter = ref(7);
    const filterType = ref("clients");
    const loading = ref(false);
    const searched = ref(false);

    const pagination = ref({
      rowsPerPage: 25,
      rowsNumber: null,
      sortBy: "entry_time",
      descending: true,
      page: 1,
    });

    async function search() {
      loading.value = true;
      searched.value = true;

      const data = {
        pagination: pagination.value,
      };

      if (agentFilter.value && agentFilter.value.length > 0)
        data["agentFilter"] = agentFilter.value;
      else if (clientFilter.value && clientFilter.value.length > 0)
        data["clientFilter"] = clientFilter.value;
      if (userFilter.value && userFilter.value.length > 0)
        data["userFilter"] = userFilter.value;
      if (timeFilter.value) data["timeFilter"] = timeFilter.value;
      if (actionFilter.value && actionFilter.value.length > 0)
        data["actionFilter"] = actionFilter.value;
      if (objectFilter.value && objectFilter.value.length > 0)
        data["objectFilter"] = objectFilter.value;
      try {
        const { audit_logs, total } = await fetchAuditLog(data);
        auditLogs.value = audit_logs;
        pagination.value.rowsNumber = total;
      } catch (e) {}

      loading.value = false;
    }

    function onRequest(data) {
      const { page, rowsPerPage, sortBy, descending } = data.pagination;

      pagination.value.page = page;
      pagination.value.rowsPerPage = rowsPerPage;
      pagination.value.sortBy = sortBy;
      pagination.value.descending = descending;

      search();
    }

    // audit detail modal
    const { dialog } = useQuasar();
    function openAuditDetail(evt, log) {
      dialog({
        component: AuditLogDetailModal,
        componentProps: {
          log,
        },
      });
    }

    function formatActionColor(action) {
      switch (action.toLowerCase()) {
        case "modify":
          return dash_warning_color.value;
        case "add":
        case "agent_install":
        case "file_transfer":
          return dash_positive_color.value;
        case "delete":
        case "failed_login":
          return dash_negative_color.value;
        default:
          return "primary";
      }
    }

    // watchers
    watch(filterType, () => {
      agentFilter.value = null;
      clientFilter.value = null;
    });

    if (props.agent) {
      agentFilter.value = [props.agent];
      watch([userFilter, actionFilter, timeFilter], search);
      watch(
        () => props.agent,
        (newValue) => {
          if (newValue) {
            agentFilter.value = [props.agent];
            search();
          }
        },
      );
    }

    // vue component hooks
    onMounted(() => {
      if (!props.agent) {
        getClientOptions();
        getAgentOptions();
      } else {
        search();
      }

      getUserOptions(true);
    });

    return {
      // data
      auditLogs,
      agentFilter,
      userFilter,
      actionFilter,
      clientFilter,
      objectFilter,
      timeFilter,
      filterType,
      loading,
      searched,
      pagination,
      userOptions,

      // non-reactive data
      clientOptions,
      agentOptions,
      columns,
      actionOptions: props.agent
        ? [...agentActionOptions]
        : [...agentActionOptions, ...actionOptions],
      objectOptions,
      timeOptions,
      filterTypeOptions,

      //computed
      tableNoDataText: computed(() =>
        searched.value
          ? t("No data found. Try to refine you search")
          : t("Click search to find audit logs"),
      ),

      // methods
      search,
      onRequest,
      openAuditDetail,
      formatActionColor,
      formatDate,
    };
  },
};
</script>
