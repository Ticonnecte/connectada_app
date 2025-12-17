import { FlatList, Modal } from "react-native";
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
} from "./styles";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import FooterLoadinglist from "@/components/FooterLoadinglist";
import React from "react";
import { ErrorContainer, ErrorText } from "../inputText/styles";
import { type Control } from "react-hook-form";
import { useInputField } from "@/hooks/useInputField";
import { useDebounced } from "@/hooks/useDebounced";
import { useModalState } from "@/hooks/useModalState";
import { useTheme } from "styled-components/native";
import Input from "../inputText";

interface IModalProps<T> {
   title?: string;
   onChangeSearch: (value: string) => void;
   label: string;
   labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK";
   placeholder?: string;
   placeholderSearch: string;
   isPending?: boolean;
   fieldName: string; //deixar obrigatorio
   control: Control<any>; //deixar obrigatorio
   dataList: IdataItemList<T>[];
   nextPage?: Function;
   onSelectItem?: (item: IdataItemList<T>) => void;
   error?: string;
   value: T;
}

type IdataItemList<T> = { label: string; value: T };

export default function InputSelectModal<T>({
   title,
   onChangeSearch = () => {},
   labelColor = "INPUT_LABEL_WHITE",
   label = "",
   fieldName,
   control,
   value,
   error,
   placeholder,
   placeholderSearch,
   isPending = false,
   dataList,
   nextPage = () => {},
   onSelectItem = () => {},
}: IModalProps<T>) {
   const theme = useTheme();
   const { onChange: FieldOnChange } = useInputField({
      fieldName: fieldName,
      control: control,
      defaultValue: value,
   });

   const { closeModal, isOpen, openModal } = useModalState();

   const [searchQuery, setSearchQuery] = useState("");

   function onChangeInputSearch(textSearch: string) {
      setSearchQuery(textSearch);
   }

   function emitChangeSearchInput() {
      onChangeSearch(searchQuery);
   }

   const { isPending: debouncedIsPending } = useDebounced({
      value: searchQuery,
      callback: emitChangeSearchInput,
      delay: 3000,
   });

   function handleOnClickItem(item: IdataItemList<T>) {
      onSelectItem(item);
      FieldOnChange(item);
      closeModal();
   }

   function handleEndReached() {
      nextPage();
   }

   const fakeInputTextValue = useMemo(() => {
      if (value) return value?.toString() ?? "Valor indefinido";

      return placeholder;
   }, [placeholder, value]);

   return (
      <>
         <FakeInputContainer>
            <FakeInputLabel color={labelColor}>{label}</FakeInputLabel>
            <FakeInputBody activeOpacity={0.8} onPress={openModal}>
               <FakeInputText hasValue={!!value}>
                  {fakeInputTextValue}
               </FakeInputText>
            </FakeInputBody>
            <ErrorContainer>
               {error && <ErrorText>{error}</ErrorText>}
            </ErrorContainer>
         </FakeInputContainer>
         <Modal
            visible={isOpen}
            animationType="fade"
            transparent
            onRequestClose={closeModal}
         >
            <ModalContainer>
               <ModalHeader>
                  {title && <ModalTitle>{title}</ModalTitle>}
                  <ModalCloseButton onPress={closeModal}>
                     <Ionicons
                        name="close"
                        size={36}
                        color={theme.COLORS.WHITE}
                     />
                  </ModalCloseButton>
               </ModalHeader>

               <InputText
                  placeholderTextColor={theme.COLORS.INPUT_PLACEHOLDER}
                  underlineColorAndroid="transparent"
                  placeholder={placeholderSearch}
                  onChangeText={onChangeInputSearch}
               />
               <FlatList
                  data={dataList}
                  renderItem={({ item }) => {
                     return (
                        <ListItem
                           onPress={() => {
                              handleOnClickItem(item);
                           }}
                           activeOpacity={0.8}
                        >
                           <ListItemText>{item.label}</ListItemText>
                        </ListItem>
                     );
                  }}
                  contentContainerStyle={{
                     padding: 2,
                     gap: 1,
                     borderRadius: 18,
                  }}
                  onEndReachedThreshold={0.5}
                  onEndReached={handleEndReached}
                  ListFooterComponent={
                     <FooterLoadinglist loading={!!isPending} />
                  }
               />
            </ModalContainer>
         </Modal>
      </>
   );
}
