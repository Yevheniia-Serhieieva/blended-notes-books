export function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch(error) {
        console.log('Error with get from local storage: ${error.message}');
    }

}

