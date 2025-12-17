import { NewsDetailsScreenView } from "./newsDetails.view"
import { useNewsDetailsViewModel } from "./newsDetails.viewmodel"

export function NewsDetailsScreen() {
  const methods = useNewsDetailsViewModel()

  return <NewsDetailsScreenView {...methods} />
}
