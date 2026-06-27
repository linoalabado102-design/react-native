import { Avatar, Button, Card, Typography, useThemeColor } from "heroui-native";
import type { JSX } from "react";
import { ImageBackground, View } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function HomeScreen(): JSX.Element {
  const themeColorForeground = useThemeColor("foreground");

  return (
    <View className="flex bg-black-500 justify-center px-6 h-full relative">
      <Card className="items-center">
        <ImageBackground
          source={{ uri: 'https://png.pngtree.com/thumb_back/fh260/background/20230713/pngtree-realistic-3d-rendering-of-modern-buildings-with-vacant-ground-in-the-image_3867759.jpg' }}
          className=" justify-center items-center w-full h-1/2"
          imageClassName="rounded-xl "

        />
        <View className="absolute top-20 justify-center w-full flex items-center">
        <Avatar size="lg "> 
          <Avatar.Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThHX_2Xuvj_pcvmEXhdLP9Ntt7Ib3eIMkFng&s' }}
          />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
        
        <Typography.Paragraph className="font-bold text-3xl text-white drop-shadow-lg ">LINO ALABADO</Typography.Paragraph>
        <Typography.Paragraph className="font-bold text-xl text-white drop-shadow-lg ">PUBMAT ARTIST</Typography.Paragraph>
        <Typography.Paragraph className="font-bold text- text-white drop-shadow-lg "></Typography.Paragraph>
        </View>

      </Card>
    </View>
  );
}
