//Validation d'une chaine de caractère
export function validationString(
      value: string | undefined,
      minLength: number,
      maxLength: number,
      fieldName: string
): { valid: boolean; error?: string } {
      if (!value || value.trim() === '') {
            return { valid: false, error: `${fieldName} is required` };
      }

      const trimmedValue = value.trim();

      if (trimmedValue.length < minLength) {
            return {
                  valid: false,
                  error: `${fieldName} must be at least ${minLength} characters`
            };
      }

      if (trimmedValue.length > maxLength) {
            return {
                  valid: false,
                  error: `${fieldName} must not exceed ${maxLength} characters`
            };
      }

      return { valid: true };
}

//Validation d'un ID
export function validateId(id: string | undefined): { valid: boolean, error?: string } {
      if (!id || id.trim() === '') {
            return {
                  valid: false,
                  error: `ID is required`
            }
      }

      return { valid: true };
}


