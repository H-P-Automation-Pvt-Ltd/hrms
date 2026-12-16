<template>
	<ion-page>
		<ion-content class="ion-padding">
			<div class="flex flex-col h-screen w-screen">
				<div class="w-full sm:w-96">
					<header
						class="flex flex-row bg-white shadow-sm py-4 px-3 items-center border-b sticky top-0 z-10"
					>
						<Button variant="ghost" class="!pl-0 hover:bg-white" @click="router.back()">
							<FeatherIcon name="chevron-left" class="h-5 w-5" />
						</Button>
						<h2 class="text-xl font-semibold text-gray-900">
							{{ __("Company Policies") }}
						</h2>
					</header>

					<div v-if="policies.loading" class="p-4 text-gray-500">{{ __("Loading...") }}</div>
					<EmptyState
						v-else-if="!policies.data?.length"
						:message="__('No company policies available')"
					/>
					<div v-else class="bg-white">
						<button
							v-for="item in policies.data"
							:key="item.policy"
							class="w-full flex flex-row items-center justify-between p-4 border-b text-left"
							@click="openPolicy(item)"
						>
							<div class="flex flex-row items-center gap-3 grow">
								<FeatherIcon name="file-text" class="h-5 w-5 text-gray-500" />
								<div class="text-base font-normal text-gray-800">{{ item.title }}</div>
							</div>
							<FeatherIcon name="chevron-right" class="h-5 w-5 text-gray-500" />
						</button>
					</div>
				</div>
			</div>

			<ion-modal
				class="policy-modal"
				:is-open="showPreview"
				@didDismiss="showPreview = false"
			>
				<FilePreviewModal v-if="selectedFile" :file="selectedFile" />
			</ion-modal>
		</ion-content>
	</ion-page>
</template>

<script setup>
import { IonContent, IonModal, IonPage } from "@ionic/vue"
import { ref } from "vue"
import { useRouter } from "vue-router"
import { Button, createResource, FeatherIcon } from "frappe-ui"

import EmptyState from "@/components/EmptyState.vue"
import FilePreviewModal from "@/components/FilePreviewModal.vue"

const router = useRouter()

const policies = createResource({
	url: "hpautomation_fca.api.company_policy.get_company_policies",
	auto: true,
})

const showPreview = ref(false)
const selectedFile = ref(null)

function openPolicy(item) {
	// keep the file's extension so the preview can tell images from documents
	const ext = item.policy.split("?")[0].split(".").pop()
	selectedFile.value = {
		file_name: `${item.title}.${ext}`,
		file_url: encodeURI(decodeURI(item.policy)),
	}
	showPreview.value = true
}
</script>

<style scoped>
.policy-modal {
	--height: 100%;
	--width: 100%;
}
</style>
