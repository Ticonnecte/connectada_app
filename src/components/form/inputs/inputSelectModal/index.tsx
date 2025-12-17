import {
   ActivityIndicator,
   FlatList,
   Modal,
   RefreshControl,
} from "react-native";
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
} from "./styles";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import FooterLoadinglist from "@/components/FooterLoadinglist";
import React from "react";
import { ErrorContainer, ErrorText } from "../inputText/styles";
import { useController, type Control } from "react-hook-form";

import { useDebounced } from "@/hooks/useDebounced";
import { useModalState } from "@/hooks/useModalState";
import { useTheme } from "styled-components/native";

interface IModalProps<T> {
   title?: string;
   onChangeSearch: (value: string) => void;
   label: string;
   labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK";
   placeholder?: string;
   placeholderSearch: string;
   isPending?: boolean;
   // fieldName: string; //deixar obrigatorio
   // control: Control<any>; //deixar obrigatorio
   dataList?: IdataItemList<T>[];
   nextPage?: Function;
   onSelectItem?: (item: IdataItemList<T>) => void;
   error?: string;
   value: IdataItemList<T>;
   cleanSearch?: Function;
}

type IdataItemList<T> = { label: string; value: T } & Record<string, any>;

export default function InputSelectModal<T>({
   title,
   onChangeSearch = () => {},
   labelColor = "INPUT_LABEL_WHITE",
   label = "",
   // fieldName,
   // control,
   value,
   error,
   placeholder,
   placeholderSearch,
   isPending = false,
   dataList = [],
   nextPage = () => {},
   onSelectItem = () => {},
   cleanSearch = () => {},
}: IModalProps<T>) {
   const theme = useTheme();
   // const { field } = useController({
   //    control,
   //    name: fieldName,
   //    defaultValue: value,
   // });

   const { isOpen, closeModal, openModal } = useModalState();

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
      delay: 500,
   });

   function handleOnClickItem(item: IdataItemList<T>) {
      onSelectItem(item);
      // field.onChange(item);
      cleanSearch();
      closeModal();
   }

   function handleEndReached() {
      nextPage();
   }

   const fakeInputTextValue = useMemo(() => {
      if (value) return value?.label ?? "Valor indefinido";

      return placeholder;
   }, [placeholder, value]);

   return (
      <>
         <FakeInputContainer>
            <FakeInputLabel color={labelColor}>{label}</FakeInputLabel>
            <FakeInputBody activeOpacity={0.8} onPress={openModal}>
               <FakeInputText hasValue={!!value} numberOfLines={2}>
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
               <InputContent>
                  <InputText
                     placeholderTextColor={theme.COLORS.INPUT_PLACEHOLDER}
                     underlineColorAndroid="transparent"
                     placeholder={placeholderSearch}
                     onChangeText={onChangeInputSearch}
                  />
                  {isPending && (
                     <IconContainerRight>
                        <ActivityIndicator
                           color={theme.COLORS.SECONDARY}
                           size={30}
                        />
                     </IconContainerRight>
                  )}
               </InputContent>
               <FlatList
                  data={dataList}
                  keyExtractor={(item) => {
                     const valueToString = item?.value?.toString() ?? "";
                     return `${item?.label?.toString()}-${valueToString}`;
                  }}
                  // refreshControl={
                  //    <RefreshControl
                  //       refreshing={isPending}
                  //       // onRefresh={handleRefresh}
                  //    />
                  // }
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
                     gap: 4,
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
