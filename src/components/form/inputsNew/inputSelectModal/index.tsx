import { ActivityIndicator, FlatList, Modal, RefreshControl } from "react-native"
import {
  InputText,
  ListItem,
  ListItemText,
  ModalCloseButton,
  ModalContainer,
  ModalHeader,
  FakeInputLabel,
  ModalTitle,
  FakeInputContainer,
  FakeInputText,
  FakeInputBody,
  IconContainerRight,
  InputContent,
} from "./styles"
import { Ionicons } from "@expo/vector-icons"
import { useEffect, useMemo, useState } from "react"
import React from "react"

import { useTheme } from "styled-components/native"
import { ErrorContainer, ErrorText } from "../styles"
import FooterLoadinglist from "@/components/footerLoadinglist"
import { ChevronDown, Search } from "lucide-react-native"
import { useDebounced } from "../utils/useDebounced"

interface IModalProps<T> {
  title?: string
  onChangeSearch?: (value: string) => void
  label?: string
  labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
  placeholder?: string
  placeholderSearch?: string
  isPending?: boolean
  disabled?: boolean
  hasDebounced?: boolean
  hasSearch?: boolean
  dataList?: IdataItemList<T>[]
  nextPage?: Function
  onSelectItem?: (item: IdataItemList<T>) => void
  handleRefresh?: () => void
  error?: string

  value: T
  cleanSearch?: () => void
}

type IdataItemList<T> = { label: string; value: T } & Record<string, any>

export default function InputSelectModal<T>({
  title,
  onChangeSearch = () => {},
  labelColor = "INPUT_LABEL_WHITE",
  label,
  hasSearch = true,
  hasDebounced = false,
  handleRefresh,
  value,
  error,
  placeholder,
  placeholderSearch = "",
  isPending = false,
  dataList = [],
  nextPage = () => {},
  onSelectItem = () => {},
  cleanSearch = () => {},
  disabled = false,
}: IModalProps<T>) {
  const theme = useTheme()

  const [isOpenModal, setIsOpenModal] = useState(false)
  function openModal() {
    setIsOpenModal(true)
  }
  function closeModal() {
    cleanSearch()
    setIsOpenModal(false)
  }

  // function onChangeInputSearch(textSearch: string) {
  //   if (!hasSearch) return
  //   onChangeSearch(textSearch)
  // }

  const [searchQuery, setSearchQuery] = useState("")

  function emitChangeSearchInput() {
    onChangeSearch(searchQuery)
  }

  function onChangeInputSearch(textSearch: string) {
    if (hasDebounced && (!textSearch.trim() || textSearch.length <= 3)) return
    if (!hasSearch) return
    if (!hasDebounced) return onChangeSearch(textSearch)
    setSearchQuery(textSearch)
  }

  const { isPending: debouncedIsPending } = useDebounced({
    value: searchQuery,
    callback: emitChangeSearchInput,
    delay: 500,
  })

  function handleOnClickItem(item: IdataItemList<T>) {
    onSelectItem(item)
    cleanSearch()
    closeModal()
  }

  function handleEndReached() {
    nextPage()
  }

  const fakeInputTextValue = useMemo(() => {
    if (value) return dataList.find((item) => item.value == value)?.label ?? "Valor indefinido"

    return placeholder
  }, [placeholder, value])

  return (
    <>
      <FakeInputContainer disabled={disabled}>
        {label && <FakeInputLabel color={labelColor}>{label}</FakeInputLabel>}
        <FakeInputBody
          hasValue={!!value}
          hasError={!!error}
          activeOpacity={0.8}
          disabled={disabled}
          onPress={openModal}
        >
          <FakeInputText hasValue={!!value} numberOfLines={2}>
            {fakeInputTextValue}
          </FakeInputText>
          <ChevronDown size={24} color={theme.COLORS.GRAY_DARK} />
        </FakeInputBody>
        <ErrorContainer>{error && <ErrorText>{error}</ErrorText>}</ErrorContainer>
      </FakeInputContainer>
      <Modal visible={isOpenModal} animationType="fade" transparent onRequestClose={closeModal}>
        <ModalContainer>
          <ModalHeader>
            {title && <ModalTitle>{title}</ModalTitle>}
            <ModalCloseButton onPress={closeModal}>
              <Ionicons name="close" size={36} color={theme.COLORS.GRAY_DARK} />
            </ModalCloseButton>
          </ModalHeader>
          {hasSearch && (
            <InputContent>
              <InputText
                placeholderTextColor={theme.COLORS.INPUT_PLACEHOLDER}
                underlineColorAndroid="transparent"
                placeholder={placeholderSearch}
                onChangeText={onChangeInputSearch}
              />

              <IconContainerRight>
                {isPending ? (
                  <ActivityIndicator color={theme.COLORS.PRIMARY_DARK} size={30} />
                ) : (
                  <Search color={theme.COLORS.PRIMARY_DARK} size={24} strokeWidth={2.5} />
                )}
              </IconContainerRight>
            </InputContent>
          )}
          <FlatList
            data={dataList}
            keyExtractor={(item) => {
              const valueToString = item?.value?.toString() ?? ""
              return `${item?.label?.toString()}-${valueToString}`
            }}
            refreshControl={<RefreshControl refreshing={isPending} onRefresh={handleRefresh} />}
            renderItem={({ item }) => {
              return (
                <ListItem
                  onPress={() => {
                    handleOnClickItem(item)
                  }}
                  activeOpacity={0.8}
                >
                  <ListItemText>{item.label}</ListItemText>
                </ListItem>
              )
            }}
            contentContainerStyle={{
              padding: 2,
              gap: 4,
              borderRadius: 18,
            }}
            onEndReachedThreshold={0.5}
            onEndReached={handleEndReached}
            ListFooterComponent={<FooterLoadinglist loading={!!isPending} />}
          />
        </ModalContainer>
      </Modal>
    </>
  )
}
