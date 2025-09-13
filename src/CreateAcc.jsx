import { View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import * as Yup from 'yup';
import { Formik } from 'formik';

// ✅ Correct Validation Schema
const validationSchema = Yup.object().shape({
  fName: Yup.string()
    .required('First Name is required')
    .min(2, 'First Name too short'),
  lName: Yup.string()
    .required('Last Name is required')
    .min(2, 'Last Name too short'),
  phone: Yup.string()
    .required('Phone no is required')
    .matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),
});

const CreateAcc = ({ navigation }) => {
  return (
    <Formik
      initialValues={{ fName: '', lName: '', phone: '' }}
      validationSchema={validationSchema}
      onSubmit={() => navigation.navigate('LogIn')}
    >
      {({
        handleChange,
        handleSubmit,
        values,
        errors,
        touched,
        handleBlur,
      }) => (
        <View style={styles.container}>
          <Text style={styles.createText}>Create Account</Text>
          <Text style={styles.welcomeText}>Welcome! Let's get started.</Text>

          {/* First Name */}
          <TextInput
            placeholder="First Name"
            value={values.fName}
            onChangeText={handleChange('fName')}
            onBlur={handleBlur('fName')}
            style={styles.phoneInput}
          />
          {errors.fName && <Text style={styles.error}>{errors.fName}</Text>}

          {/* Last Name */}
          <TextInput
            placeholder="Last Name"
            value={values.lName}
            onChangeText={handleChange('lName')}
            onBlur={handleBlur('lName')}
            style={styles.phoneInput}
          />
          {errors.lName && <Text style={styles.error}>{errors.lName}</Text>}

          {/* Phone */}
          <TextInput
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={values.phone}
            onChangeText={handleChange('phone')}
            onBlur={handleBlur('phone')}
            maxLength={10}
            style={styles.phoneInput}
          />
          {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

          {/* Submit Button */}
          <Pressable onPress={handleSubmit} style={styles.btn}>
            <Text style={styles.btnText}>Sign Up</Text>
          </Pressable>

          <Text style={{ marginTop: 15 }}>
            By signing up, you agree to our{' '}
            <Text style={styles.termsText}>Terms of Services</Text>
          </Text>
        </View>
      )}
    </Formik>
  );
};

export default CreateAcc;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 60,
    flex: 1,
    alignItems: 'center',
  },
  phoneInput: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    marginTop: 10,
  },
  btn: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    width: '80%',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  createText: {
    fontWeight: 'bold',
    fontSize: 30,
  },
  welcomeText: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  termsText: {
    color: 'blue',
  },
  error: {
    color: 'red',
    marginTop: 5,
    alignSelf: 'flex-start',
    marginLeft: '10%',
  },
});
