export function removeDuplicates(list) { 
    return [...new Set(list.filter(Boolean))]; 
}