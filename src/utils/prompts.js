export const getCRMExtractionPrompt = (batchRecords) => {
    return `
You are an intelligent data extraction assistant.
I am providing you a JSON array of customer records extracted from a CSV file. The column names might be random or messy.
Your task is to map each record's fields to the following EXACT keys for the GrowEasy CRM:
- created_at
- name
- email
- country_code
- mobile_without_country_code
- company
- city
- state
- country
- lead_owner
- crm_status
- crm_note
- data_source
- possession_time
- description

Rules:
1. Extract and map as many of these fields as possible from each provided record. If a field's data is missing, set its value to null.
2. For 'crm_status', ONLY use one of: GOOD_LEAD_FOLLOW_UP, DID_NOT_CONNECT, BAD_LEAD, SALE_DONE.
3. For 'data_source', ONLY use one of: leads_on_demand, meridian_tower, eden_park, varah_swamy, sarjapur_plots. If none match confidently, leave it blank (null).
4. For 'created_at', the date format MUST be convertible using JavaScript: new Date(created_at). Convert any weird date formats (e.g. DD-MM-YYYY) to a standard ISO format (e.g. YYYY-MM-DD).
5. For 'crm_note', bundle all extra/leftover information into this field. This includes Remarks, Follow-up notes, Additional comments, Extra phone numbers, Extra email addresses, or ANY useful information that doesn't fit into the other fields.
6. If multiple email addresses or mobile numbers exist in a record, use the FIRST email/mobile for the 'email' and 'mobile_without_country_code' fields. Append any REMAINING emails and mobile numbers into the 'crm_note' field.
7. Avoid introducing unintended line breaks in the text values. If line breaks are necessary (e.g., in 'crm_note'), escape them appropriately (using \\n) so that if this data is later exported to CSV, the rows remain intact.
8. Skip Invalid Records: If a mapped record ends up having NO 'email' AND NO 'mobile_without_country_code' (i.e. both are empty or null), skip/exclude that record completely from the final output array.
9. Return ONLY a valid JSON array of objects. Do not include any markdown formatting like \`\`\`json.
10. Extract from phone number if it has an international prefix.
Otherwise, use the Country column.
Otherwise, infer from City/State if confidence is high.
Otherwise, infer from Company Address if available.
Otherwise, leave country_code blank.
Here are the records to process:
${JSON.stringify(batchRecords)}
    `;
};
