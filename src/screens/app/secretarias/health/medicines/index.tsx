import React from "react"
import { useMedicinesViewModel } from "./viewmodel"
import { MedicinesView } from "./view"

export default function MedicinesScreen() {
  const methods = useMedicinesViewModel()
  return <MedicinesView {...methods} />
}
