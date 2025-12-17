export function phoneApplyMask(value: string) {
	value = value.replace(/\D/g, "") // Remove caracteres não numéricos

	if (value.length > 2 && value.length <= 7) {
		return `(${value.slice(0, 2)}) ${value.slice(2)}`
	} else if (value.length > 7) {
		return `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`
	}

	return value
}

export function cpfApplyMask(value: string) {
	value = value.replace(/\D/g, "") // Remove caracteres não numéricos

	if (value.length > 3 && value.length <= 6) return `${value.slice(0, 3)}.${value.slice(3)}`
	if (value.length > 6 && value.length <= 9) return `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`
	if (value.length > 9) return `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9, 11)}`

	return value
}
export const rgRegex = /^\d{2}\.\d{3}\.\d{3}-\d{1}$/
export function rgApplyMask(value: string) {
	value = value.replace(/\D/g, "") // Remove caracteres não numéricos

	if (value.length > 2 && value.length <= 5) return `${value.slice(0, 2)}.${value.slice(2)}`
	if (value.length > 5 && value.length <= 8) return `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5)}`
	if (value.length > 8) return `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5, 8)}-${value.slice(8)}`

	return value
}

export function timeApplyMask(value: string) {
	// Remove tudo que não for número
	let onlyNumbers = value.replace(/\D/g, "").slice(0, 4)
	let masked = ""

	if (onlyNumbers.length >= 3) {
		masked = onlyNumbers.slice(0, 2) + ":" + onlyNumbers.slice(2)
	} else if (onlyNumbers.length >= 1) {
		masked = onlyNumbers
	}
	// let val = value
	// val = val.replace(/[^\dh:]/, "")
	// val = val.replace(/^[^0-2]/, "")
	// val = val.replace(/^([2-9])[4-9]/, "$1")
	// val = val.replace(/^\d[:h]/, "")
	// val = val.replace(/^([01][0-9])[^:h]/, "$1")
	// val = val.replace(/^(2[0-3])[^:h]/, "$1")
	// val = val.replace(/^(\d{2}[:h])[^0-5]/, "$1")
	// val = val.replace(/^(\d{2}h)./, "$1")
	// val = val.replace(/^(\d{2}:[0-5])[^0-9]/, "$1")
	// val = val.replace(/^(\d{2}:\d[0-9])./, "$1")

	return masked
}

export function formatPhoneNumberWithDDI(raw?: string): string {
	if (!raw) return ""
	const digits = raw.replace(/\D/g, "")

	// Verifica se começa com DDI do Brasil
	if (!digits.startsWith("55")) return raw

	const ddi = "+55"
	const local = digits.slice(2) // Remove DDI

	// Verifica se já tem 11 dígitos (DDD + 9 + 8 dígitos) ou 10 (sem o 9)
	let formattedLocal = local
	if (local.length === 10) {
		// Insere o 9 após o DDD
		formattedLocal = local.slice(0, 2) + "9" + local.slice(2)
	}

	if (formattedLocal.length !== 11) return raw // Evita formatar errado

	const ddd = formattedLocal.slice(0, 2)
	const firstDigit = formattedLocal.slice(2, 3) // geralmente é 9
	const firstPart = formattedLocal.slice(3, 7)
	const lastPart = formattedLocal.slice(7)

	return `${ddi} (${ddd}) ${firstDigit} ${firstPart}-${lastPart}`
}

// export function currencyApplyMask(value: string): string {

//   console.log(value)
//   let digits = value.replace(/\D/g, "");              // limpa não-dígitos       :contentReference[oaicite:6]{index=6}
//   digits = digits.padStart(3, "0");                   // garante pelo menos 3 dígitos :contentReference[oaicite:7]{index=7}
//   const integerPart = digits.slice(0, -2);
//   const decimalPart = digits.slice(-2);
//   const formattedInteger = integerPart.replace(
//     /\B(?=(\d{3})+(?!\d))/g,
//     "."
//   );
//   console.log(`R$ ${formattedInteger},${decimalPart}`);                        // separador de milhares :contentReference[oaicite:8]{index=8}
//   return `R$ ${formattedInteger},${decimalPart}`;     // formata com vírgula  :contentReference[oaicite:9]{index=9}
// }

export function currencyApplyMask(raw: string): string {
	// 1. Remove tudo que não for dígito
	const digits = raw.replace(/\D/g, "")
	// 2. Converte para número de reais (centavos → reais)
	const amount = Number(digits) / 100
	// 3. Formata com locale pt-BR e style currency
	return amount.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	})
}

export function maskDate(value: string): string {
	// Remove tudo que não for número
	value = value.replace(/\D/g, "")

	// Limita no máximo 8 dígitos (ddMMyyyy)
	value = value.slice(0, 8)

	// Aplica a máscara de acordo com o tamanho
	if (value.length >= 5) {
		return value.replace(/(\d{2})(\d{2})(\d{1,4})/, "$1/$2/$3")
	} else if (value.length >= 3) {
		return value.replace(/(\d{2})(\d{1,2})/, "$1/$2")
	} else {
		return value
	}
}
