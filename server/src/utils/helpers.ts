export function isAccountLocked(lockedDate?: Date | null) {
    return Boolean(lockedDate && lockedDate.getTime() > Date.now())
}