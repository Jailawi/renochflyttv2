
// Utility function to format Swedish phone numbers to international format
// Does not support international numbers other than Swedish
const formatPhoneNumber = (phoneNumber: string): string => {
  // Remove all non-digit characters
  const digits = phoneNumber.replace(/\D/g, '')

  if (digits.startsWith('07')) {
    return `+46${digits.slice(1)}`
  }

  if (digits.startsWith('46')) {
    return `+${digits}`
  }

  if (digits.startsWith('0046')) {
    return `+${digits.slice(2)}`
  }

  return digits
}

export default formatPhoneNumber;