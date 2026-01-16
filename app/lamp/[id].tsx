import Slider from "@react-native-community/slider";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, Switch, Text, View } from "react-native";
import {
  Lamp,
  disconnectLamp,
  getLamp,
  setBrightness,
  setHue,
  setOn,
  setSat,
  updateState
} from "../services/lampService";

export default function LampControl() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const id = String(params.id ?? "");
  const [lamp, setLamp] = useState<Lamp | null>(null);

  // Local UI state for brightness & RGB to provide instant feedback
  const [localBrightness, setLocalBrightness] = useState<number>(0);
  const [localHue, setLocalHue] = useState<number>(0);
  const [localSat, setLocalSat] = useState<number>(0);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const lamp = await getLamp(id);
        if (mounted) {
          setLamp(lamp);
          setLocalBrightness(lamp.state.bri ?? 0);
          setLocalHue(lamp.state.hue ?? 0);
          setLocalSat(lamp.state.sat ?? 0);
        }
      } catch (e) {
        console.warn(e);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  async function togglePower(next: boolean) {
    try {
      const updated = await setOn(id, next);
      setLamp(updated);
      updateState(id)
    } finally {
    }
  }

  async function onBrightnessComplete(bri: number) {
    try {
      const updated = await setBrightness(id, Math.round(bri));
      setLamp(updated);
      updateState(id)
    } finally {
    }
  }

  async function onHueComplete(hue: number) {
    try {
      const updated = await setHue(id, Math.round(hue));
      setLamp(updated);
      updateState(id)
    } finally {
    }
  }

  async function onSatComplete(sat: number) {
    try {
      const updated = await setSat(id, Math.round(sat));
      setLamp(updated);
      updateState(id)
    } finally {
    }
  }

  async function onDisconnect() {
    try {
      await disconnectLamp(id);
      router.back();
    } finally {
    }
  }

  function hsvToRgb(h: number, s: number, v: number) {
    let r = 0, g = 0, b = 0;
    let i;
    let f, p, q, t;

    // h: 0-360, s: 0-1, v: 0-1
    i = Math.floor(h / 60) % 6;
    f = h / 60 - i;
    p = v * (1 - s);
    q = v * (1 - f * s);
    t = v * (1 - (1 - f) * s);

    switch (i) {
      case 0: r = v; g = t; b = p; break;
      case 1: r = q; g = v; b = p; break;
      case 2: r = p; g = v; b = t; break;
      case 3: r = p; g = q; b = v; break;
      case 4: r = t; g = p; b = v; break;
      case 5: r = v; g = p; b = q; break;
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    };
  }

  function rgbToHex(r: number, g: number, b: number) {
    return (
      "#" +
      [r, g, b]
        .map((x) => {
          const hex = x.toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        })
        .join("")
    );
  }

  const hueDeg = (localHue / 65535) * 360;
  const satNorm = localSat / 255;
  const briNorm = localBrightness / 255;
  const { r, g, b } = hsvToRgb(hueDeg, satNorm, briNorm);
  const previewColor = rgbToHex(r, g, b);

  if (!lamp) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading lamp…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ marginBottom: 12 }}>
        <Text style={{ fontSize: 20 }}>{lamp.name}</Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <Text>Power</Text>
        <Switch value={!!lamp.state.on} onValueChange={togglePower} />
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text style={{ marginBottom: 8 }}>Brightness: {localBrightness}</Text>
        <Slider
          minimumValue={0}
          maximumValue={255}
          value={localBrightness}
          onValueChange={(v) => setLocalBrightness(Math.round(v))}
          onSlidingComplete={onBrightnessComplete}
          minimumTrackTintColor="#007AFF"
          thumbTintColor="#007AFF"
        />
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text style={{ marginBottom: 8 }}>Saturation: {localSat}</Text>
        <Slider
          minimumValue={0}
          maximumValue={255}
          value={localSat}
          onValueChange={(v) => setLocalSat(Math.round(v))}
          onSlidingComplete={onSatComplete}
          minimumTrackTintColor="#FF4D4D"
          thumbTintColor="#FF4D4D"
        />
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text style={{ marginBottom: 8 }}>Hue: {localHue}</Text>
        <Slider
          minimumValue={0}
          maximumValue={65535}
          value={localHue}
          onValueChange={(v) => setLocalHue(Math.round(v))}
          onSlidingComplete={onHueComplete}
          minimumTrackTintColor="#33CC33"
          thumbTintColor="#33CC33"
        />
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text style={{ marginBottom: 8 }}>Color Preview</Text>
        <View style={{
          height: 64,
          borderRadius: 8,
          backgroundColor: previewColor,
          marginBottom: 8,
          justifyContent: "center",
          alignItems: "center"
        }}>
          <Text style={{ color: "#000", fontWeight: "600" }}>{previewColor}</Text>
        </View>
      </View>

      <View style={{ marginTop: 24 }}>
        <Pressable onPress={onDisconnect} style={{ padding: 12, backgroundColor: "#f66", borderRadius: 8 }}>
          <Text style={{ color: "#fff", textAlign: "center" }}>Disconnect</Text>
        </Pressable>
      </View>
    </View>
  );
}
