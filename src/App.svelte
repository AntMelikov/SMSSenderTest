<script lang="ts">
    import PhoneTable from "./lib/components/PhoneTable.svelte";
    import { mockPhones } from "./lib/data/generate";
</script>

<h1 class="text-2xl font-bold p-4">SMS Sender</h1>
<PhoneTable phones={mockPhones} />
