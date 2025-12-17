import { ModalComponent } from "./BottomSheetContext"
import { SheetOne, SheetTwo } from "./components/teste"
import { bottomSheetConfirmAction } from "./modals/bottomSheetConfirmAction"
import { bottomSheetGuestRequest } from "./modals/bottomSheetGuestRequest"
import { bottomSheetInputCam } from "./modals/bottomSheetInputCam"

export const modalRegistry: Record<string, any> = {
  modal1: SheetOne,
  modal2: SheetTwo,
  guestRequest: bottomSheetGuestRequest,
  inputCam: bottomSheetInputCam,
  confirmAction: bottomSheetConfirmAction
}
