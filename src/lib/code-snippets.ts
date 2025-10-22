export interface CodeSnippet {
  week: number;
  title: string;
  code: string;
}

export const codeSnippets: CodeSnippet[] = [
  {
    week: 2,
    title: "GPIO Programming using Arduino Uno",
    code: `// Code:

const int buttonpin = 2;
const int ledpin = 13;
int buttonstate = 0;

void setup()
{
  pinMode(ledpin, OUTPUT);
  pinMode(buttonpin, INPUT);
}

void loop()
{
  buttonstate = digitalRead(buttonpin);
  if (buttonstate == HIGH)
  {
    digitalWrite(ledpin, HIGH);
  }
  else
  {
    digitalWrite(ledpin, LOW);
  }
}
`,
  },
  {
    week: 3,
    title: "Blink an LED",
    code: `// Program:

void setup()
{
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop()
{
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
`,
  },
  {
    week: 4,
    title: "Interfacing Light Sensor with Arduino",
    code: `// Code:

const int sensorpin = 2;
const int ledpin = 13;
int sensorstate = 1;

void setup()
{
  pinMode(ledpin, OUTPUT);
  pinMode(sensorpin, INPUT);
}

void loop()
{
  sensorstate = digitalRead(sensorpin);
  if (sensorstate == HIGH)
  {
    digitalWrite(ledpin, LOW);
  }
  else
  {
    digitalWrite(ledpin, HIGH);
  }
}
`,
  },
  {
    week: 6,
    title: "Use sensors to measure the temperature & humidity",
    code: `// Code:

#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

const int trigPin = 9;
const int echoPin = 10;
const int ldrPin = A0;

void setup()
{
  Serial.begin(9600);
  dht.begin();
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop()
{
  delay(2000); // Delay before reading sensors

  float humidity = dht.readHumidity();
  float temperatureC = dht.readTemperature();

  // Check if any reads failed and exit early (use of isnan for float check)
  if (isnan(humidity) || isnan(temperatureC)) {
    Serial.println("Failed to read from DHT sensor!");
  }
  else {
    Serial.print("Humidity: ");
    Serial.print(humidity);
    Serial.print("% | Temperature: ");
    Serial.print(temperatureC);
    Serial.println("°C");
  }

  // Ultrasonic Distance Sensor logic (HC-SR04)
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  // Measure the duration of the echo pulse
  long duration = pulseIn(echoPin, HIGH);
  
  // Convert time duration to distance in cm (using speed of sound: 343m/s or 0.0343cm/µs)
  float distanceCm = duration * 0.034 / 2; 
  
  Serial.print("Distance: ");
  Serial.print(distanceCm);
  Serial.println(" cm");

  // LDR Sensor logic
  int ldrValue = analogRead(ldrPin);
  Serial.print("LDR Value: ");
  Serial.println(ldrValue);
  Serial.println("---");

  delay(1000); // Delay before next loop iteration
}
`,
  },
  {
    week: 7,
    title: "Interfacing actuators using Arduino Uno",
    code: `// Code:

#include <Servo.h>

Servo myservo;
int pos = 0;

void setup() {
  myservo.attach(9); // Attaches the servo on pin 9 to the servo object
}

void loop() {
  // Sweep the servo from 0 degrees to 180 degrees
  for (pos = 0; pos <= 180; pos += 1) { 
    myservo.write(pos); // Tell servo to go to position in variable 'pos'
    delay(15);          // Wait 15ms for the servo to reach the position
  }

  // Sweep the servo from 180 degrees to 0 degrees
  for (pos = 180; pos >= 0; pos -= 1) {
    myservo.write(pos); // Tell servo to go to position in variable 'pos'
    delay(15);          // Wait 15ms for the servo to reach the position
  }
}
`,
  },
  {
    week: 9,
    title: "Design of Traffic Control System",
    code: `// Code:

const int redLED = 2;
const int yellowLED = 3;
const int greenLED = 4;

void setup() {
  pinMode(redLED, OUTPUT);
  pinMode(yellowLED, OUTPUT);
  pinMode(greenLED, OUTPUT);
}

void loop() {
  // 1. Red Light ON (all others OFF) - Hold for 5 seconds
  digitalWrite(redLED, HIGH);
  digitalWrite(yellowLED, LOW);
  digitalWrite(greenLED, LOW);
  delay(5000); // 5 seconds

  // 2. Green Light ON (all others OFF) - Hold for 5 seconds
  digitalWrite(redLED, LOW);
  digitalWrite(yellowLED, LOW);
  digitalWrite(greenLED, HIGH);
  delay(5000); // 5 seconds

  // 3. Yellow Light ON (all others OFF) - Hold for 2 seconds (Warning/Transition)
  digitalWrite(redLED, LOW);
  digitalWrite(yellowLED, HIGH);
  digitalWrite(greenLED, LOW);
  delay(2000); // 2 seconds
}
`,
  },
  {
    week: 10,
    title: "Temperature Cooling System",
    code: `// Code:

#define sensorpin A0
const int motorpin = 9;

void setup() {
  Serial.begin(9600);
  pinMode(motorpin, OUTPUT);
  pinMode(sensorpin, INPUT);
}

void loop() {
  // Read the analog value from the sensor
  int reading = analogRead(sensorpin); 
  
  // Convert the 0-1023 analog reading to voltage (assuming 5V reference)
  float voltage = reading * (5.0 / 1024.0); 
  
  // Convert voltage to Celsius (assuming LM35: 10mV per degree Celsius)
  float tempC = voltage * 100; 

  Serial.print("Temperature");
  Serial.print(tempC);
  // Prints the degree symbol (C2 B0 is the UTF-8 encoding for '°')
  Serial.print("\\xC2\\xB0"); 
  Serial.print(" C) ");

  // Convert Celsius to Fahrenheit
  float tempF = (tempC * 9.0 / 5.0) + 32.0; 

  Serial.print(tempF);
  Serial.print("\\xC2\\xB0");
  Serial.print(" F ");

  // Control logic: If temperature is above 27°C, turn the motor ON
  if (tempC > 27) {
    digitalWrite(motorpin, LOW); // Note: LOW here turns the motor ON, suggesting 
    delay(1000);                 // the motor control circuit is active-low (using a transistor/relay).
    Serial.print("Motor ON");
  } 
  // Otherwise, turn the motor OFF
  else {
    digitalWrite(motorpin, HIGH);
    delay(1000);
    Serial.print("Motor OFF");
  }
  
  delay(1000);
}
`,
  },
  {
    week: 11,
    title: "ADC Conversion using Arduino",
    code: `// Code:

int dValue, analogInputV;

void setup() {
  Serial.begin(9600);
}

void loop() {
  // Read the analog value from pin A0 (0 to 1023)
  dValue = analogRead(A0);
  
  // Print the raw digital value
  Serial.print("Digital value: ");
  Serial.print(dValue);
  
  // Convert the digital value to voltage in mV.
  // The constant 4.887 is derived from: (5000 mV / 1024) ≈ 4.8828, 
  // which is often rounded for simplicity.
  analogInputV = dValue * 4.887; 
  
  // Print the converted analog voltage in mV
  Serial.print(", Analog Input voltage: ");
  Serial.print(analogInputV);
  Serial.println(" mV");
  
  delay(1000);
}
`,
  },
  {
    week: 12,
    title: "DAC Conversion MCP4725",
    code: `// Code:

#include <Wire.h>
#define MCP4725 0x61

unsigned int adc;
byte buffer[3];

void setup() {
  Serial.begin(9600);
  Wire.begin();
  delay(2000);
}

void loop() {
  // Read analog input A0 and scale it
  adc = analogRead(A0);
  adc = adc * 4;
  
  // Convert A0 reading to an input voltage (ipvolt)
  // Assumes a 12-bit ADC result (0-4096), but the analogRead is 10-bit (0-1023).
  // The multiplication by 4 implies a scaling to 12 bits (1024 * 4 = 4096).
  float ipvolt = (5.0 / 4096.0) * adc; 
  
  // Set up the I2C buffer for the DAC write
  buffer[0] = 0b01000000; // Control byte (Fast mode, Write DAC register)
  buffer[1] = adc >> 4;    // High byte of the 12-bit ADC value
  buffer[2] = adc << 4;    // Low byte of the 12-bit ADC value
  
  // Read analog input A1 and scale it
  unsigned int analogread = analogRead(A1) * 4;
  
  // Convert A1 reading to an output voltage (opvolt)
  float opvolt = (5.0 / 4096.0) * analogread;
  
  // Send data to the DAC
  Wire.beginTransmission(MCP4725);
  Wire.write(buffer[0]);
  Wire.write(buffer[1]);
  Wire.write(buffer[2]);
  Wire.endTransmission();
  
  // Print ADC value for A0
  Serial.print("A IP:");
  Serial.print(adc);
  Serial.print(" V:");
  Serial.print(ipvolt);
  Serial.print("\\n");
  
  // Print ADC value for A1
  Serial.print("D OP:");
  Serial.print(analogread);

  // Print the calculated output voltage (opvolt)
  Serial.print(" ");
  Serial.print("V:");
  Serial.print(opvolt);
  
  // Print newline and delay
  Serial.print("\\n");
  delay(500);
}
`,
  },
  {
    week: 13,
    title: "GPIO Configuration using Raspberry Pi",
    code: `# Code:

import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setwarnings(False)
GPIO.setup(18, GPIO.OUT)

while True:
    # Turn LED ON
    print("LED ON")
    GPIO.output(18, GPIO.HIGH)
    time.sleep(10)  # LED stays ON for 10 seconds

    # Turn LED OFF
    print("LED OFF")
    GPIO.output(18, GPIO.LOW)
    time.sleep(1)   # LED stays OFF for 1 second
`,
  },
  {
    week: 14,
    title: "Camera Module",
    code: `# Code:

import picamera
from time import sleep

# Initialize the camera object
camera = picamera.PiCamera()

# Set camera resolution and brightness
camera.resolution = (1024, 768)
camera.brightness = 60

# Start the live preview
camera.start_preview()

# Add a text annotation to the preview and captured image
camera.annotate_text = "22EG112E05"

# Wait for 10 seconds (allows time for focus/adjustment)
sleep(10)

# Capture the image and save it to the specified path
camera.capture('/home/anurag/Desktop/iot/image.jpeg')

# Stop the live preview
camera.stop_preview()
`,
  },
  {
    week: 15,
    title: "Speed Control of Motor (PWM)",
    code: `# Code:

import RPi.GPIO as GPIO
import time 

GPIO.setmode(GPIO.BCM)
GPIO.setup(16, GPIO.OUT)  # PWM for speed control
GPIO.setup(20, GPIO.OUT)  # Direction control
GPIO.setup(21, GPIO.OUT)  # Direction control

# Initialize PWM object on GPIO 16 with a frequency of 100 Hz
p = GPIO.PWM(16, 100)
p.start(0)  # Start PWM with 0% duty cycle

while True:
    # ----------------------------------------------------
    # Step 1: Run Motor in Forward Direction at Low Speed (25% Duty Cycle)
    # ----------------------------------------------------
    # Set direction: Pin 21 HIGH, Pin 20 LOW
    GPIO.output(21, True)
    GPIO.output(20, False)
    
    # Change speed to 25% duty cycle
    p.ChangeDutyCycle(25)
    
    # Enable the motor (assuming GPIO 16 is an enable pin or PWM)
    GPIO.output(16, True)
    
    time.sleep(3) # Run for 3 seconds
    
    # Disable the motor
    GPIO.output(16, False)

    # ----------------------------------------------------
    # Step 2: Run Motor in Reverse Direction at Medium Speed (50% Duty Cycle)
    # ----------------------------------------------------
    # Set direction: Pin 21 LOW, Pin 20 HIGH
    GPIO.output(21, False)
    GPIO.output(20, True)

    # Change speed to 50% duty cycle
    p.ChangeDutyCycle(50)
    
    # Enable the motor
    GPIO.output(16, True)
    
    time.sleep(3) # Run for 3 seconds
    
    # Disable the motor
    GPIO.output(16, False)
    
    # Stop the PWM signal and break the loop 
    # (Note: 'while True' loop is immediately followed by 'p.stop()'
    # which suggests the script only runs the two steps once, then stops)
    p.stop()
    break
`,
  },
  {
    week: 16,
    title: "WiFi LED Web Control (ESP8266)",
    code: `# Code:

#include <ESP8266WiFi.h>
const char* ssid = "Anurag university";
const char* password = "57105710";
String header;
String LED1State = "off";
const int LED1 = D0;
WiFiServer server(80);

void setup() {
Serial.begin(115200);
  
pinMode(LED1, OUTPUT);
  	digitalWrite(LED1, LOW);
  	Serial.print("Connecting to ");
  	Serial.println(ssid);
  	WiFi.begin(ssid, password);

  	while (WiFi.status() != WL_CONNECTED) {
    		delay(500);
    		Serial.print(".");
  	}
 	 Serial.println("");
  	Serial.println("WiFi connected-->");
  	Serial.println("Copy this IP address: ");
  	Serial.println(WiFi.localIP());
  	server.begin();
}
void loop() {
  	WiFiClient client = server.available();
 	 if (client) {
    		Serial.println("new client connected");
    		String currentLine = "";
    		while (client.connected()) {
      			if (client.available()) {
        				char c = client.read();
        				Serial.write(c);
        				header += c;
        				if (c == '\\n') {
          					if (currentLine.length() == 0) {
            					client.println("HTTP/1.1 200 OK");
            					client.println("Content-type:text/html");
            					client.println("Connection: close");
            
client.println();
            if (header.indexOf("GET /LED1/on") >= 0) {
              	Serial.println("LED1 on");
              	LED1State = "on";
             	digitalWrite(LED1, HIGH);
            } else if (header.indexOf("GET /LED1/off") >= 0) {
             	 Serial.println("LED1 off");
             	 LED1State = "off";
              	digitalWrite(LED1, LOW);
            }
            client.println("<!DOCTYPE html><html>");
client.println("<head><meta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">");
            client.println("<link rel=\\"icon\\" href=\\"data:,\\">");
client.println("<style>html { font-family: Cairo; display: inline; margin: 0px auto; text-align: center; background-color: #ccffb3;}");
client.println(".button { background-color: #006699; border: none; color: white; padding:     16px 40px;");
            client.println("text-decoration: none; font-size: 35px; margin: 2px; cursor: pointer;}");
            client.println(".button2 {background-color: #555555;}</style></head>");
 client.println("<svg width=\\"300\\" height=\\"80\\"><text fill=\\"#00bfbf\\" font-  family=\\"serif\\" font-size=\\"24\\" id=\\"svg_1\\" stroke=\\"#000000\\" text-anchor=\\"middle\\" transform=\\"matrix(1.35388 0 0 1.42308 -6.66283 -8.67308)\\" x=\\"86.5\\" xml:space=\\"preserve\\" y=\\"41.5\\">Circuit Digest</text></svg>");
            client.println("<body><h1>Welcome to ECE-A Web Server</h1>");
            client.println("<p>LED1_State: " + LED1State + "</p>");

            if (LED1State == "off") {
client.println("<p><a href=\\"/LED1/on\\"><button class=\\"button\\">ON</button></a></p>");
              	client.println("<svg width=\\"500\\" height=\\"300\\"><ellipse cx=\\"258.5\\" cy=\\"125.5\\" fill=\\"#ffffff\\" rx=\\"47\\" ry=\\"52\\" stroke=\\"#ffffaa\\" stroke-width=\\"5\\"/><rect fill=\\"#cccccc\\" height=\\"40\\" stroke=\\"#ffffaa\\" stroke-width=\\"5\\" transform=\\"rotate(-0.485546 261 187.5)\\" width=\\"39\\" x=\\"241.5\\" y=\\"167.5\\"/></svg>");
            	} 
else {
client.println("<p><a href=\\"/LED1/off\\"><button class=\\"button button2\\">OFF</button></a></p>");
client.println("<svg width=\\"500\\" height=\\"300\\"><ellipse cx=\\"258.5\\" cy=\\"125.5\\" fill=\\"#ff7f00\\" rx=\\"47\\" ry=\\"52\\" stroke=\\"#ffffaa\\" stroke-width=\\"5\\"/><rect fill=\\"#cccccc\\" height=\\"40\\" stroke=\\"#ffffaa\\" stroke-width=\\"5\\" transform=\\"rotate(-0.485546 261 187.5)\\" width=\\"39\\" x=\\"241.5\\" y=\\"167.5\\"/></svg>");
            	}
            	client.println("</body></html>");
            	client.println();
            	break;
         		}
 else {
            		currentLine = "";
          		}
        	} 
else if (c != '\\r') {
          		currentLine += c;
        	}
      }
    }
    header = "";
    client.stop();
    Serial.println("Client disconnected");
    Serial.println("");
  
}
}
`,
  },
];
