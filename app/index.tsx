import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { connectToLamp, Lamp, scanNearby } from "./services/lampService";

export default function Index() {
  const router = useRouter();
  const [lamps, setLamps] = useState<Lamp[]>([]);
  const [loading, setLoading] = useState(false);
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const found = await scanNearby();
      setLamps(found);
      console.log("index lamps: " + lamps)
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onPressLamp(id: string) {
    setConnectingId(id);
    try {
      await connectToLamp(id);
      router.push(`/lamp/${id}`);
    } catch (e) {
      console.warn(e);
    } finally {
      setConnectingId(null);
    }
  }

  async function onRefresh() {
    setRefreshing(true);
    try {
      const found = await scanNearby();
      setLamps(found);
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Nearby Lamps</Text>

      {loading && lamps.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8 }}>Scanning for lamps…</Text>
        </View>
      ) : (
        <FlatList
          data={lamps}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onPressLamp(item.id)}
              style={{
                padding: 12,
                marginBottom: 8,
                borderRadius: 8,
                backgroundColor: "#fff",
                elevation: 1,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 4,
              }}
            >
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View>
                  <Text style={{ fontSize: 16 }}>{item.name}</Text>
                </View>

                {connectingId === item.id ? (
                  <ActivityIndicator />
                ) : (
                  <Text style={{ color: "#007AFF" }}>Connect</Text>
                )}
              </View>
            </Pressable>
          )}
          ListEmptyComponent={<Text style={{ color: "#666" }}>No lamps found. Pull to refresh.</Text>}
        />
      )}
    </View>
  );
}
