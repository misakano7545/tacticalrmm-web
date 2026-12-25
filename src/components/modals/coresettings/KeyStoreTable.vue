<template>
  <div>
    <div class="row">
      <div class="text-subtitle2">{{ $t("Global Key Store") }}</div>
      <q-space />
      <q-btn
        size="sm"
        color="grey-5"
        text-color="black"
        class="q-mr-sm"
        :label="isPwd ? $t('Show values') : $t('Hide values')"
        :icon="isPwd ? 'visibility_off' : 'visibility'"
        @click="isPwd = !isPwd"
      />
      <q-btn
        size="sm"
        color="grey-5"
        icon="fas fa-plus"
        text-color="black"
        :label="$t('Add key')"
        @click="addKey"
      />
    </div>
    <q-separator />
    <q-table
      dense
      :rows="keystore"
      :columns="columns"
      v-model:pagination="pagination"
      row-key="id"
      binary-state-sort
      hide-pagination
      virtual-scroll
      :rows-per-page-options="[0]"
      :no-data-label="$t('No Keys added yet')"
    >
      <!-- body slots -->
      <template v-slot:body="props">
        <q-tr
          :props="props"
          class="cursor-pointer"
          @dblclick="editKey(props.row)"
        >
          <!-- context menu -->
          <q-menu context-menu>
            <q-list dense style="min-width: 200px">
              <q-item clickable v-close-popup @click="editKey(props.row)">
                <q-item-section side>
                  <q-icon name="edit" />
                </q-item-section>
                <q-item-section>{{ $t("Edit") }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="deleteKey(props.row)">
                <q-item-section side>
                  <q-icon name="delete" />
                </q-item-section>
                <q-item-section>{{ $t("Delete") }}</q-item-section>
              </q-item>

              <q-separator></q-separator>

              <q-item clickable v-close-popup>
                <q-item-section>{{ $t("Close") }}</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
          <!-- name -->
          <q-td>
            {{ props.row.name }}
          </q-td>
          <!-- value -->
          <q-td>
            {{ isPwd ? "****" : props.row.value }}
          </q-td>
        </q-tr>
      </template>
    </q-table>
  </div>
</template>

<script>
import KeyStoreForm from "@/components/modals/coresettings/KeyStoreForm.vue";
import mixins from "@/mixins/mixins";
import { t } from "@/i18n";

export default {
  name: "KeyStoreTable",
  mixins: [mixins],
  data() {
    return {
      keystore: [],
      isPwd: true,
      pagination: {
        rowsPerPage: 0,
        sortBy: "name",
        descending: true,
      },
      columns: [
        {
          name: "name",
          label: t("Name"),
          field: "name",
          align: "left",
          sortable: true,
        },
        {
          name: "value",
          label: t("Value"),
          field: "value",
          align: "left",
          sortable: true,
        },
      ],
    };
  },
  methods: {
    getKeyStore() {
      this.$q.loading.show();

      this.$axios
        .get("/core/keystore/")
        .then((r) => {
          this.$q.loading.hide();
          this.keystore = r.data;
        })
        .catch(() => {
          this.$q.loading.hide();
        });
    },
    addKey() {
      this.$q
        .dialog({
          component: KeyStoreForm,
        })
        .onOk(() => {
          this.getKeyStore();
        });
    },
    editKey(key) {
      this.$q
        .dialog({
          component: KeyStoreForm,
          componentProps: {
            globalKey: key,
          },
        })
        .onOk(() => {
          this.getKeyStore();
        });
    },
    deleteKey(key) {
      this.$q
        .dialog({
          title:  t("Delete key: {0}?", [key.name]),
          cancel: true,
          ok: { label: t("Delete"), color: "negative" },
        })
        .onOk(() => {
          this.$q.loading.show();
          this.$axios
            .delete(`/core/keystore/${key.id}/`)
            .then(() => {
              this.getKeyStore();
              this.$q.loading.hide();
              this.notifySuccess( t("key: {0} was deleted!", [key.name]));
            })
            .catch(() => {
              this.$q.loading.hide();
            });
        });
    },
  },
  mounted() {
    this.getKeyStore();
  },
};
</script>
