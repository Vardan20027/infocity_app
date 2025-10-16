import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useContainer } from './hook';
import { Styles } from './styles';
import { MButton, MIcon, MInput, MText } from '../../../components';
import { ICON_NAMES } from '../../../components/MIcons/icon_names';
import { FONT_STYLE } from '../../../styles';
import CategoryList from './CategoryList';
import { DropDown } from './DropDown';

const LoginScreen = () => {
  const { handleLoginAction } = useContainer();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState(1);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedLang, setSelectedLang] = useState('Հայերեն');
  const [selectedCity, setSelectedCity] = useState('Yerevan');
  const styles = Styles();

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else handleLoginAction({ name, phone, code, selectedLang, selectedCity });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MIcon name={ICON_NAMES.LOGO} style={styles.logo} />
      </View>

      <View style={styles.content}>
        <MText children="INFOCITY" globalStyle={styles.title} />

        {step === 1 && (
          <>
            <MInput
              placeholder="Անուն Ազգանուն"
              value={name}
              onChange={setName}
              inputContainerStyle={styles.input}
            />
            <MInput
              placeholder="Հեռախոս"
              value={phone}
              onChange={setPhone}
              keyboardType="numeric"
              inputContainerStyle={styles.input}
            />
          </>
        )}

        {step === 2 && (
          <MInput
            placeholder="* * * *"
            value={code}
            onChange={setCode}
            inputContainerStyle={[styles.input, FONT_STYLE.text_h2.regular]}
          />
        )}

        {step === 3 && (
          <View>
            <DropDown
              icon={ICON_NAMES.EARTH}
              label={selectedLang}
              isOpen={openDropdown === 'lang'}
              onToggle={() =>
                setOpenDropdown(openDropdown === 'lang' ? null : 'lang')
              }
              onSelect={val => {
                setSelectedLang(val);
                setOpenDropdown(null);
              }}
              data={['Հայերեն', 'Русский', 'English']}
            />

            {openDropdown !== 'lang' && (
              <DropDown
                icon={ICON_NAMES.LOCATION}
                label={selectedCity}
                isOpen={openDropdown === 'city'}
                onToggle={() =>
                  setOpenDropdown(openDropdown === 'city' ? null : 'city')
                }
                onSelect={val => {
                  setSelectedCity(val);
                  setOpenDropdown(null);
                }}
                data={[
                  'Yerevan',
                  'Gyumri',
                  'Vanadzor',
                  'Hrazdan',
                  'Kapan',
                  'Goris',
                ]}
              />
            )}
          </View>
        )}
        {step === 4 && (
          <View>
            <MText
              children={
                'Ընտրեք 3 հիմնական էմոցիաները, որոնք\n ցանկանում եք զգալ, հավելվածը ըստ այդմ\n ձեզ կառաջարկի լավագույն տարբերակները:\n Դրանք կարող եք ընթացքում փոխել,\n հավելվածի ներսում։'
              }
              globalStyle={{
                textAlign: 'center',
              }}
            />
            <CategoryList />
          </View>
        )}
      </View>

      {step === 1 && (
        <View style={styles.socialContainer}>
          <MText children="Գրանցվել մեկ հպումով" />
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialIcon}>
              <MIcon name={ICON_NAMES.SOCIAL.GOOGLE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <MIcon name={ICON_NAMES.SOCIAL.FB} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <MIcon name={ICON_NAMES.SOCIAL.MAIL} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      <MButton
        title={step < 4 ? 'Առաջ' : 'Գրանցվել'}
        containerStyle={styles.button}
        onPress={handleNext}
      />
    </View>
  );
};

export { LoginScreen };
