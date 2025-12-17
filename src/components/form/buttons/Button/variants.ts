import theme from "@/styles/theme"

interface ButtonStyle {
  button: {
    backgroundColor: string
    borderWidth?: number
    borderColor?: string
  }
  title: {
    color: string
    fontSize?: number
  }
  icon: {
    color: string
  }
}

export interface ButtonVariant {
  enabled: ButtonStyle
  disabled: ButtonStyle
}

const buttonPrimary: ButtonVariant = {
  enabled: {
    button: {
      backgroundColor: theme.COLORS.PRIMARY_DARK,
    },
    title: {
      color: theme.COLORS.WHITE,
    },
    icon: {
      color: theme.COLORS.WHITE,
    },
  },
  disabled: {
    button: {
      backgroundColor: theme.COLORS.PRIMARY_DARK,
    },
    title: {
      color: theme.COLORS.WHITE,
    },
    icon: {
      color: theme.COLORS.WHITE,
    },
  },
}

const buttonOutLine: ButtonVariant = {
  enabled: {
    button: {
      borderWidth: 2,
      borderColor: theme.COLORS.PRIMARY_DARK,
      backgroundColor: "transparent",
    },
    title: {
      color: theme.COLORS.PRIMARY_DARK,
    },
    icon: {
      color: theme.COLORS.PRIMARY_DARK,
    },
  },
  disabled: {
    button: {
      borderWidth: 2,
      borderColor: theme.COLORS.PRIMARY_DARK,
      backgroundColor: "transparent",
    },
    title: {
      color: theme.COLORS.PRIMARY_DARK,
    },
    icon: {
      color: theme.COLORS.PRIMARY_DARK,
    },
  },
}

const buttonTransparent: ButtonVariant = {
  enabled: {
    button: {
      backgroundColor: "transparent",
    },
    title: {
      color: theme.COLORS.PRIMARY_DARK,
      fontSize: 17,
    },
    icon: {
      color: theme.COLORS.PRIMARY_DARK,
    },
  },
  disabled: {
    button: {
      backgroundColor: "transparent",
    },
    title: {
      color: theme.COLORS.PRIMARY_DARK,
      fontSize: 17,
    },
    icon: {
      color: theme.COLORS.PRIMARY_DARK,
    },
  },
}

const buttonWarn: ButtonVariant = {
  enabled: {
    button: {
      backgroundColor: theme.COLORS.RED,
    },
    title: {
      color: theme.COLORS.WHITE,
      fontSize: 17,
    },
    icon: {
      color: theme.COLORS.RED,
    },
  },
  disabled: {
    button: {
      backgroundColor: theme.COLORS.RED,
    },
    title: {
      color: theme.COLORS.WHITE,
      fontSize: 17,
    },
    icon: {
      color: theme.COLORS.RED,
    },
  },
}

export const variants = {
  primary: buttonPrimary,

  outline: buttonOutLine,

  transparent: buttonTransparent,
  warn: buttonWarn,
}
