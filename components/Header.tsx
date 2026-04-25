import React, { useState } from 'react';
import { Appbar, Avatar, Menu, Divider } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function Header() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  // Funções para evitar recriação de lógica inline
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
    <Appbar.Header elevated style={{ backgroundColor: '#fff' }}>
      <Appbar.Content title="Estoque-IA" titleStyle={{ fontWeight: 'bold', color:'rgb(56, 56, 56)', fontSize: 22}} />
        <Menu
            visible={visible}
            onDismiss={closeMenu}
            anchor={
                <Appbar.Action 
                // Aumentamos o tamanho do ícone container para comportar o avatar maior
                size={40} 
                icon={() => (
                    <Avatar.Image 
                    size={40} // Novo tamanho do avatar
                    source={{ uri: 'https://i.pravatar.cc/150?u=estoque' }} 
                    />
                )} 
                onPress={openMenu} 
                />
            }
        >
        <Menu.Item leadingIcon="account" onPress={closeMenu} title="Perfil" />
        <Menu.Item leadingIcon="cog" onPress={closeMenu} title="Configurações" />
        <Divider />
        <Menu.Item 
            leadingIcon="logout" 
            onPress={() => {
                closeMenu();
                router.replace('/(auth)');
            }} 
            title="Sair" 
            titleStyle={{ color: 'red' }}
        />
      </Menu>
    </Appbar.Header>
  );
}