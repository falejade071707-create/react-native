import { Avatar, Button, Card, Typography, useThemeColor } from "heroui-native";
import type { JSX } from "react";
import { ImageBackground, View } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function HomeScreen(): JSX.Element {
  const themeColorForeground = useThemeColor("foreground");

  return (
    <View className="flex bg-red-500 justify-center px-6 h-full relative">
      <Card className="items-center">
        <ImageBackground
          source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHMasyhHdufLBHxqf7Tmghp9cFaqbsmZsxXvjUqMyXnQ&s=10' }}
          className=" justify-center items-center w=full h-1/2"
          imageClassName="rounded-x1 "

        />
        <Avatar className="absolute top-25">
          <Avatar.Image 
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvT-m0OCAeNkol6aeylgzAx3k02FNxbxCHct0mpX7aIg&s=10' }} 
          />
          <Avatar.Fallback>JD</Avatar.Fallback>
         </Avatar>

        <Typography.Paragraph className="font-bold text-amber-500">KING JADE</Typography.Paragraph>
      </Card>
    </View>
  );
}
 