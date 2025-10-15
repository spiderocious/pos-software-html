export function getTimeStamps() {
    return {
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString()
    }
}