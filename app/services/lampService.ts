export type Lamp = {
  id: string;
  name: string;
  type: string;
  modelid: string;
  manufacturername: string;
  productname: string;
  uniqueid: string;
  swversion: string;
  swconfigid: string;
  productid: string;
  state: {
    on: boolean;
    bri: number;
    hue: number;
    sat: number;
    effect: string;
    xy: [number, number];
    ct: number;
    alert: string;
    colormode: string;
    mode: string;
    reachable: boolean;
  };
  swupdate: {
    state: string;
    lastinstall: string;
  };
  capabilities: {
    certified: boolean;
    control: {
      mindimlevel: number;
      maxlumen: number;
      colorgamuttype: string;
      colorgamut: [ [number, number], [number, number], [number, number] ];
      ct: {
        min: number;
        max: number;
      };
    };
    streaming: {
      renderer: boolean;
      proxy: boolean;
    };
  };
  config: {
    archetype: string;
    function: string;
    direction: string;
    startup: {
      mode: string;
      configured: boolean;
    };
  };
  connected?: boolean;
};

import initialLamps from "./initial_lamps.json";

const INITIAL_LAMPS: Lamp[] = initialLamps as Lamp[];

let lamps: Lamp[] = INITIAL_LAMPS.map(l => ({ ...l }));

let bridge = "";

let username = "";

function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function findBridge() {
  let race = [];
  for (let i = 0; i <= 255; i++) {
    let ip = `192.168.0.${i}`;
    race.push(
      fetch(`http://${ip}/description.xml`, {
        method: "GET"
      })
      .then((res) => {
        if (res.status == 200) {
          bridge = ip;
        }
      })
      .catch(e => {
        // console.log(`http://${ip}/description.xml: ${e}`)
        })
    );
  }
  return Promise.any(race);
}

async function getUsername() {
  if (!bridge) {
    await findBridge();
  }
  const res = await fetch(`http://${bridge}/api`, {
    method: "POST",
    body: JSON.stringify({
      devicetype: "my_hue_app#mobile"
    })
  });
  const json = await res.json();
  return json[0].success.username;
}

export async function scanNearby(): Promise<Lamp[]> {
  if (!bridge || !username) {
    username = await getUsername();
    console.log(username);
  }
  try {
    console.log("try: " + bridge + "|" + username)
    const res = await fetch(`http://${bridge}/api/${username}/lights`, {
      method: "GET"
    })
    const lights = await res.json();
    lamps = Object.entries(lights).map(([id, l]: [string, any]) => ({
      ...l,
      id,
    }));
  } catch {
    console.log("catch lamps")
    lamps = INITIAL_LAMPS.map(l => ({...l}));
  }
  
  return lamps;
}

export async function connectToLamp(id: string): Promise<Lamp> {
  const idx = lamps.findIndex(l => l.id === id);
  if (idx === -1) throw new Error("Lamp not found");
  lamps[idx].connected = true;
  return { ...lamps[idx] };
}

export async function disconnectLamp(id: string): Promise<void> {
  const idx = lamps.findIndex(l => l.id === id);
  if (idx !== -1) lamps[idx].connected = false;
}

export async function getLamp(id: string): Promise<Lamp> {
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  return lamp;
}

export async function setOn(id: string, on: boolean): Promise<Lamp> {
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.on = on;
  return { ...lamp };
}

export async function setBrightness(id: string, brightness: number): Promise<Lamp> {
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.bri = Math.max(0, Math.min(100, Math.round(brightness)));
  return { ...lamp };
}

export async function setHue(id: string, hue: number): Promise<Lamp> {
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.hue = hue;
  return { ...lamp };
}

export async function setSat(id: string, sat: number): Promise<Lamp> {
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.sat = sat;
  return { ...lamp };
}

export async function updateState(id: string): Promise<Lamp> {
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  console.log("update: " + JSON.stringify({
        on: lamp.state.on,
        bri: lamp.state.bri,
        sat: lamp.state.sat,
        hue: lamp.state.hue
      }))
  try {
    const res = await fetch(`http://${bridge}/api/${username}/lights/${id}/state`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        on: lamp.state.on,
        bri: lamp.state.bri,
        sat: lamp.state.sat,
        hue: lamp.state.hue
      })
    })
  } catch (e) {
    console.log("update catch: " + e)
  }
  return { ...lamp }
}