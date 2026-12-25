<template>
  <q-dialog ref="dialogRef" @hide="onDialogHide">
    <q-card style="min-width: 75vw; max-heigth: 75vh" class="q-dialog-plugin">
      <q-bar>
        {{ localRole ? "Editing Role" : "Adding Role" }}
        <q-space />
        <q-btn dense flat icon="close" v-close-popup />
      </q-bar>
      <q-form ref="form" @submit="onSubmit">
        <q-card-section class="row">
          <q-input
            :label="$t('Role Name')"
            class="col-6"
            dense
            outlined
            v-model="localRole.name"
            :rules="[(val) => !!val || '*Required']"
          />
        </q-card-section>
        <q-card-section class="scroll" style="height: 70vh">
          <!-- Permissions -->
          <div class="text-subtitle2">{{ $t("Super User") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox v-model="localRole.is_superuser" :label="$t('Super User')" />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Reporting") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_view_reports"
                :label="$t('Reporting Viewer')"
              />
              <q-checkbox
                v-model="localRole.can_manage_reports"
                :label="$t('Reporting Manager')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Accounts") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_accounts"
                :label="$t('List User Accounts')"
              />
              <q-checkbox
                v-model="localRole.can_manage_accounts"
                :label="$t('Manage User Accounts')"
              />
              <q-checkbox
                v-model="localRole.can_list_roles"
                :label="$t('List Roles')"
              />
              <q-checkbox
                v-model="localRole.can_manage_roles"
                :label="$t('Manage Roles')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Agents") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_agents"
                :label="$t('List Agents')"
              />
              <q-checkbox
                v-model="localRole.can_list_agent_history"
                :label="$t('List Agent History')"
              />
              <q-checkbox
                v-model="localRole.can_use_mesh"
                :label="$t('Use MeshCentral')"
              />
              <q-checkbox
                v-model="localRole.can_uninstall_agents"
                :label="$t('Uninstall Agents')"
              />
              <q-checkbox
                v-model="localRole.can_update_agents"
                :label="$t('Update Agents')"
              />
              <q-checkbox
                v-model="localRole.can_edit_agent"
                :label="$t('Edit Agents')"
              />
              <q-checkbox
                v-model="localRole.can_manage_procs"
                :label="$t('Manage Processes')"
              />
              <q-checkbox
                v-model="localRole.can_view_eventlogs"
                :label="$t('View Event Logs')"
              />
              <q-checkbox
                v-model="localRole.can_send_cmd"
                :label="$t('Send Command')"
              />
              <q-checkbox
                v-model="localRole.can_use_terminal"
                :label="$t('Use Terminal')"
              />
              <q-checkbox
                v-model="localRole.can_reboot_agents"
                :label="$t('Shutdown / Reboot Agents')"
              />
              <q-checkbox
                v-model="localRole.can_send_wol"
                :label="$t('Wake-Up (WoL) Agents')"
              />
              <q-checkbox
                v-model="localRole.can_install_agents"
                :label="$t('Install Agents')"
              />
              <q-checkbox
                v-model="localRole.can_run_scripts"
                :label="$t('Run Script')"
              />
              <q-checkbox
                v-model="localRole.can_run_bulk"
                :label="$t('Bulk Actions')"
              />
              <q-checkbox
                v-model="localRole.can_recover_agents"
                :label="$t('Recover Agents')"
              />
              <q-checkbox
                v-model="localRole.can_use_registry"
                :label="$t('Use Registry')"
              />
              <q-checkbox
                v-model="localRole.can_use_file_browser"
                :label="$t('Use File Browser')"
              />
            </div>
          </q-card-section>
          <div class="text-subtitle2">{{ $t("Core") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_notes"
                :label="$t('List Notes')"
              />
              <q-checkbox
                v-model="localRole.can_manage_notes"
                :label="$t('Manage Notes')"
              />
              <q-checkbox
                v-model="localRole.can_view_core_settings"
                :label="$t('View Global Settings')"
              />
              <q-checkbox
                v-model="localRole.can_edit_core_settings"
                :label="$t('Edit Global Settings')"
              />
              <q-checkbox
                v-model="localRole.can_view_global_keystore"
                :label="$t('View Global Key Store')"
              />
              <q-checkbox
                v-model="localRole.can_edit_global_keystore"
                :label="$t('Edit Global Key Store')"
              />
              <q-checkbox
                v-model="localRole.can_do_server_maint"
                :label="$t('Do Server Maintenance')"
              />
              <q-checkbox
                v-model="localRole.can_code_sign"
                :label="$t('Manage Code Signing')"
              />
              <q-checkbox
                v-model="localRole.can_list_api_keys"
                :label="$t('List API Keys')"
              />
              <q-checkbox
                v-model="localRole.can_manage_api_keys"
                :label="$t('Manage API Keys')"
              />
              <q-checkbox
                v-model="localRole.can_run_urlactions"
                :label="$t('Run URL Actions')"
              />
              <q-checkbox
                v-model="localRole.can_view_customfields"
                :label="$t('View Custom Fields')"
              />
              <q-checkbox
                v-model="localRole.can_manage_customfields"
                :label="$t('Edit Custom Fields')"
              />
              <q-checkbox
                v-model="localRole.can_view_schedules"
                :label="$t('List Schedules')"
              />
              <q-checkbox
                v-model="localRole.can_manage_schedules"
                :label="$t('Manage Schedules')"
              />
              <q-checkbox
                v-if="!hosted"
                v-model="localRole.can_use_webterm"
                :label="$t('Use TRMM Server Web Terminal')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Checks") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_checks"
                :label="$t('List Checks')"
              />
              <q-checkbox
                v-model="localRole.can_manage_checks"
                :label="$t('Manage Checks')"
              />
              <q-checkbox
                v-model="localRole.can_run_checks"
                :label="$t('Run Checks')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Clients") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_clients"
                :label="$t('List Clients')"
              />
              <q-checkbox
                v-model="localRole.can_manage_clients"
                :label="$t('Manage Clients')"
              />
              <q-checkbox
                v-model="localRole.can_list_sites"
                :label="$t('List Sites')"
              />
              <q-checkbox
                v-model="localRole.can_manage_sites"
                :label="$t('Manage Sites')"
              />
              <q-checkbox
                v-model="localRole.can_list_deployments"
                :label="$t('List Deployments')"
              />
              <q-checkbox
                v-model="localRole.can_manage_deployments"
                :label="$t('Manage Deployments')"
              />
            </div>
          </q-card-section>

          <q-card-section class="row">
            <tactical-dropdown
              class="col-6"
              :label="$t('Allowed Clients')"
              :options="clientOptions"
              v-model="localRole.can_view_clients"
              :hint="$t('Empty means all clients are allowed')"
              outlined
              mapOptions
              multiple
              filterable
            />
          </q-card-section>
          <q-card-section class="row">
            <tactical-dropdown
              class="col-6"
              :label="$t('Allowed Sites')"
              :options="siteOptions"
              v-model="localRole.can_view_sites"
              :hint="$t('Empty means all sites are allowed')"
              outlined
              mapOptions
              multiple
              filterable
            />
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Automation Policies") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_automation_policies"
                :label="$t('List Automation Policies')"
              />
              <q-checkbox
                v-model="localRole.can_manage_automation_policies"
                :label="$t('Manage Automation Policies')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Tasks") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_autotasks"
                :label="$t('List Tasks')"
              />
              <q-checkbox
                v-model="localRole.can_manage_autotasks"
                :label="$t('Manage Tasks')"
              />
              <q-checkbox
                v-model="localRole.can_run_autotasks"
                :label="$t('Run Tasks')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Logs") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_view_auditlogs"
                :label="$t('View Audit Logs')"
              />
              <q-checkbox
                v-model="localRole.can_view_debuglogs"
                :label="$t('View Debug Logs')"
              />
              <q-checkbox
                v-model="localRole.can_list_pendingactions"
                :label="$t('List Pending Actions')"
              />
              <q-checkbox
                v-model="localRole.can_manage_pendingactions"
                :label="$t('Manage Pending Actions')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Scripts") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_scripts"
                :label="$t('List Scripts')"
              />
              <q-checkbox
                v-model="localRole.can_manage_scripts"
                :label="$t('Manage Scripts')"
              />
              <q-checkbox
                v-if="!hosted"
                v-model="localRole.can_run_server_scripts"
                :label="$t('Run Scripts on TRMM Server')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Alerts") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_alerts"
                :label="$t('List Alerts')"
              />
              <q-checkbox
                v-model="localRole.can_manage_alerts"
                :label="$t('Manage Alerts')"
              />
              <q-checkbox
                v-model="localRole.can_list_alerttemplates"
                :label="$t('List Alert Templates')"
              />
              <q-checkbox
                v-model="localRole.can_manage_alerttemplates"
                :label="$t('Manage Alert Templates')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Windows Services") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_manage_winsvcs"
                :label="$t('Manage Windows Services')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Software") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_list_software"
                :label="$t('List Software')"
              />
              <q-checkbox
                v-model="localRole.can_manage_software"
                :label="$t('Manage Software')"
              />
            </div>
          </q-card-section>

          <div class="text-subtitle2">{{ $t("Windows Updates") }}</div>
          <q-separator />
          <q-card-section class="row">
            <div class="q-gutter-sm">
              <q-checkbox
                v-model="localRole.can_manage_winupdates"
                :label="$t('Manage Windows Updates')"
              />
            </div>
          </q-card-section>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn dense flat :label="$t('Cancel')" v-close-popup />
          <q-btn
            :loading="loading"
            dense
            flat
            :label="$t('Save')"
            color="primary"
            type="submit"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script>
// composition imports
import { computed, ref, watch } from "vue";
import { useStore } from "vuex";
import { useDialogPluginComponent } from "quasar";
import { saveRole, editRole } from "@/api/accounts";
import { useClientDropdown, useSiteDropdown } from "@/composables/clients";
import { notifySuccess } from "@/utils/notify";

// ui imports
import TacticalDropdown from "@/components/ui/TacticalDropdown.vue";

export default {
  components: { TacticalDropdown },
  name: "RolesForm",
  emits: [...useDialogPluginComponent.emits],
  props: { role: Object },
  setup(props) {
    // quasar setup
    const { dialogRef, onDialogHide, onDialogOK } = useDialogPluginComponent();

    // store
    const store = useStore();
    const hosted = computed(() => store.state.hosted);

    // dropdown setup
    const { clientOptions } = useClientDropdown(true);
    const { siteOptions } = useSiteDropdown(true);

    const role = props.role
      ? ref(Object.assign({}, props.role))
      : ref({
          name: "",
          is_superuser: false,
          // agent perms
          can_list_agents: false,
          can_recover_agents: false,
          can_use_mesh: false,
          can_uninstall_agents: false,
          can_update_agents: false,
          can_edit_agent: false,
          can_manage_procs: false,
          can_view_eventlogs: false,
          can_send_cmd: false,
          can_use_terminal: false,
          can_reboot_agents: false,
          can_install_agents: false,
          can_run_scripts: false,
          can_run_bulk: false,
          can_manage_winsvcs: false,
          can_list_agent_history: false,
          can_send_wol: false,
          // software perms
          can_list_software: false,
          can_manage_software: false,
          // note perms
          can_list_notes: false,
          can_manage_notes: false,
          // settings perms
          can_view_core_settings: false,
          can_edit_core_settings: false,
          can_view_global_keystore: false,
          can_edit_global_keystore: false,
          can_do_server_maint: false,
          can_code_sign: false,
          can_run_urlactions: false,
          can_view_customfields: false,
          can_manage_customfields: false,
          can_view_schedules: false,
          can_manage_schedules: false,
          // api key perms
          can_list_api_keys: false,
          can_manage_api_keys: false,
          // check perms
          can_list_checks: false,
          can_manage_checks: false,
          can_run_checks: false,
          // client perms
          can_list_clients: false,
          can_manage_clients: false,
          can_list_sites: false,
          can_manage_sites: false,
          // deployment perms
          can_list_deployments: false,
          can_manage_deployments: false,
          // automation perms
          can_list_automation_policies: false,
          can_manage_automation_policies: false,
          // task perms
          can_list_autotasks: false,
          can_manage_autotasks: false,
          can_run_autotasks: false,
          // log perms
          can_view_auditlogs: false,
          can_view_debuglogs: false,
          can_list_pendingactions: false,
          can_manage_pendingactions: false,
          // script perms
          can_list_scripts: false,
          can_manage_scripts: false,
          // alert perms
          can_list_alerts: false,
          can_manage_alerts: false,
          can_list_alerttemplates: false,
          can_manage_alerttemplates: false,
          // update perms
          can_manage_winupdates: false,
          // account perms
          can_list_accounts: false,
          can_manage_accounts: false,
          can_list_roles: false,
          can_manage_roles: false,
          can_view_clients: [],
          can_view_sites: [],
          // server scripts and web terminal
          can_run_server_scripts: false,
          can_use_webterm: false,
          // reporting perms
          can_view_reports: false,
          can_manage_reports: false,
          can_use_registry: false,
          can_use_file_browser: false,
        });

    const loading = ref(false);

    async function onSubmit() {
      loading.value = true;
      try {
        const result = props.role
          ? await editRole(role.value.id, role.value)
          : await saveRole(role.value);
        notifySuccess(result);
        onDialogOK();
      } catch (e) {
        console.error(e);
      }
      loading.value = false;
    }

    watch(
      () => role.value.is_superuser,
      (newValue) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        Object.keys(role.value).forEach((key, index) => {
          if (typeof role.value[key] === "boolean") {
            role.value[key] = newValue;
          }
        });
      },
    );

    return {
      // reactive data
      localRole: role,
      loading,
      clientOptions,
      siteOptions,
      hosted,

      onSubmit,

      // quasar dialog
      dialogRef,
      onDialogHide,
    };
  },
};
</script>
