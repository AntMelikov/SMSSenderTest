<script lang="ts">
    import type { PhoneNumber } from "../types";
    import { formatPrice } from "../utils/format";

    let { phones }: { phones: PhoneNumber[] } = $props();
</script>

<table class="w-full text-sm">
    <thead>
        <tr
            class="border-b border-gray-200 text-left text-gray-500 *:px-3 *:py-2 *:font-medium"
        >
            <th>Number</th>
            <th>Country</th>
            <th>Client</th>
            <th>Operator</th>
            <th>Price</th>
        </tr>
    </thead>
    <tbody>
        {#each phones as phone (phone.id)}
            <tr class="border-b border-gray-200 *:px-3 *:py-2">
                <td>{phone.number}</td>
                <td>{phone.operator.country.name}</td>
                <td>{phone.client.name}</td>
                <td>{phone.operator.name}</td>
                <td>{formatPrice(phone.operator.pricePerSmsCents)}</td>
            </tr>
        {/each}
    </tbody>
</table>
