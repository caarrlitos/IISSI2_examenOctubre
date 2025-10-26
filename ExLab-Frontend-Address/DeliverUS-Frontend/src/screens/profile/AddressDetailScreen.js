import React, { useState, useEffect, useContext } from 'react'
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform, Pressable, Switch } from 'react-native' //NOTESE EL USO DE SWITCH
import { ErrorMessage, Formik } from 'formik'
import * as yup from 'yup'
import InputItem from '../../components/InputItem'
import TextSemibold from '../../components/TextSemibold'
import { addAddress } from '../../api/AddressEndpoints'
import { showMessage } from 'react-native-flash-message'
import { brandPrimary, brandPrimaryTap, brandSuccessDisabled } from '../../styles/GlobalStyles'
import { buildInitialValues } from '../Helper'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import TextRegular from '../../components/TextRegular'
import * as GlobalStyles from '../../styles/GlobalStyles'
import TextError from '../../components/TextError'


export default function AddressDetailScreen({ navigation, route }) {

  const [backendErrors, setBackendErrors] = useState()

  const initialAddressValues = { alias: null, street: null, city: null, province: null, zipCode: null, isDefault: false }
  const validationSchema = yup.object().shape({
    alias: yup
      .string()
      .max(255, 'Name too long')
      .required('Name is required'),
    street: yup
      .string()
      .max(255, 'Address too long')
      .required('Address is required'),
    city: yup
      .string()
      .nullable(),
    province: yup
      .string()
      .max(255, 'Name too long')
      .required('Province is required'),
    zipCode: yup
      .number()
      .required('Postal code is required'),
    isDefault: yup
      .boolean()
  })

  const createAddress = async (values) => {
    setBackendErrors([])
    try {
      const createdAddress = await addAddress(values)
      showMessage({
        message: `Address ${createdAddress.alias} succesfully created`,
        type: 'success',
        style: GlobalStyles.flashStyle,
        titleStyle: GlobalStyles.flashTextStyle
      })
      navigation.navigate('AddressScreen', { dirty: true })
    } catch (error) {
      console.log(error)
      setBackendErrors(error.errors)
    }
  }

  return (
    <Formik
      validationSchema={validationSchema}
      initialValues={initialAddressValues}
      onSubmit={createAddress}>
      {({ handleSubmit, values, setFieldValue }) => (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
          >
            <View style={styles.container}>
                <TextSemibold textStyle={styles.title}>Nueva dirección</TextSemibold>
            <View style={{ alignItems: 'center' }}>
              <View style={{ width: '100%' }}>
                <InputItem
                  name='alias'
                  label='Alias'
                />
                <InputItem
                  name='street'
                  label='Calle'
                />
                <InputItem
                  name='city'
                  label='Ciudad'
                />
                <InputItem
                  name='province'
                  label='Provincia'
                />
                <InputItem
                  name='zipCode'
                  label='Codigo Postal'
                />
                <View style={{ marginTop: 30, flexDirection: 'row', justifyContent: 'space-between' }}>
                <TextSemibold>Dirección predeterminada</TextSemibold>
                <Switch
                  trackColor={{ false: GlobalStyles.brandSecondary, true: GlobalStyles.brandPrimary }}
                  thumbColor={values.availability ? GlobalStyles.brandSecondary : '#f4f3f4'}
                  // onValueChange={toggleSwitch}
                  value={values.isDefault}
                  style={styles.switch}
                  onValueChange={value =>
                    setFieldValue('isDefault', value)
                  }
                />
                </View>
                <ErrorMessage name={'isDefault'} render={msg => <TextError>{msg}</TextError>} />

                {backendErrors &&
                  backendErrors.map((error, index) => <TextError key={index}>{error.param}-{error.msg}</TextError>)
                }
                <Pressable
                  onPress={handleSubmit}
                  style={({ pressed }) => [
                    {
                      backgroundColor: pressed
                        ? GlobalStyles.brandSuccessTap
                        : GlobalStyles.brandSuccess
                    },
                    styles.button
                  ]}>
                  <View style={[{ flex: 1, flexDirection: 'row', justifyContent: 'center' }]}>
                    <TextRegular textStyle={styles.text}>
                      Guardar dirección
                    </TextRegular>
                  </View>
                </Pressable>
              </View>
              </View>
            </View>
          </KeyboardAvoidingView>

        </ScrollView>
      )}
    </Formik >
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 15,
  },
  button: {
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
    text: {
    fontSize: 16,
    color: 'white',
    alignSelf: 'center',
    marginLeft: 5
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  toggleLabel: {
    fontSize: 16,
  },
  switch: {
    marginTop: 5,
    alignItems: 'right'
  }
})
