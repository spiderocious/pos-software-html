export function success(message, data) {
    return { status: true, message, data}
}

export function error(error) {
    return { status: false, error }
}