/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 25.0, "minX": 0.0, "maxY": 1131.0, "series": [{"data": [[0.0, 25.0], [0.1, 44.0], [0.2, 48.0], [0.3, 49.0], [0.4, 51.0], [0.5, 52.0], [0.6, 54.0], [0.7, 54.0], [0.8, 55.0], [0.9, 56.0], [1.0, 57.0], [1.1, 58.0], [1.2, 59.0], [1.3, 60.0], [1.4, 60.0], [1.5, 61.0], [1.6, 62.0], [1.7, 63.0], [1.8, 64.0], [1.9, 65.0], [2.0, 66.0], [2.1, 67.0], [2.2, 68.0], [2.3, 69.0], [2.4, 70.0], [2.5, 71.0], [2.6, 72.0], [2.7, 73.0], [2.8, 74.0], [2.9, 75.0], [3.0, 76.0], [3.1, 77.0], [3.2, 79.0], [3.3, 80.0], [3.4, 81.0], [3.5, 83.0], [3.6, 84.0], [3.7, 85.0], [3.8, 87.0], [3.9, 88.0], [4.0, 89.0], [4.1, 90.0], [4.2, 91.0], [4.3, 92.0], [4.4, 92.0], [4.5, 93.0], [4.6, 94.0], [4.7, 94.0], [4.8, 95.0], [4.9, 95.0], [5.0, 96.0], [5.1, 97.0], [5.2, 98.0], [5.3, 99.0], [5.4, 100.0], [5.5, 101.0], [5.6, 101.0], [5.7, 102.0], [5.8, 103.0], [5.9, 104.0], [6.0, 105.0], [6.1, 106.0], [6.2, 106.0], [6.3, 107.0], [6.4, 108.0], [6.5, 109.0], [6.6, 110.0], [6.7, 110.0], [6.8, 111.0], [6.9, 112.0], [7.0, 112.0], [7.1, 113.0], [7.2, 114.0], [7.3, 114.0], [7.4, 115.0], [7.5, 116.0], [7.6, 117.0], [7.7, 117.0], [7.8, 118.0], [7.9, 119.0], [8.0, 120.0], [8.1, 120.0], [8.2, 121.0], [8.3, 121.0], [8.4, 122.0], [8.5, 122.0], [8.6, 123.0], [8.7, 123.0], [8.8, 124.0], [8.9, 124.0], [9.0, 125.0], [9.1, 125.0], [9.2, 126.0], [9.3, 126.0], [9.4, 127.0], [9.5, 127.0], [9.6, 127.0], [9.7, 128.0], [9.8, 128.0], [9.9, 129.0], [10.0, 129.0], [10.1, 129.0], [10.2, 130.0], [10.3, 130.0], [10.4, 131.0], [10.5, 131.0], [10.6, 132.0], [10.7, 132.0], [10.8, 132.0], [10.9, 133.0], [11.0, 133.0], [11.1, 134.0], [11.2, 134.0], [11.3, 134.0], [11.4, 135.0], [11.5, 135.0], [11.6, 136.0], [11.7, 136.0], [11.8, 137.0], [11.9, 137.0], [12.0, 137.0], [12.1, 138.0], [12.2, 138.0], [12.3, 138.0], [12.4, 139.0], [12.5, 139.0], [12.6, 140.0], [12.7, 140.0], [12.8, 140.0], [12.9, 141.0], [13.0, 141.0], [13.1, 141.0], [13.2, 142.0], [13.3, 142.0], [13.4, 142.0], [13.5, 143.0], [13.6, 143.0], [13.7, 144.0], [13.8, 144.0], [13.9, 144.0], [14.0, 145.0], [14.1, 145.0], [14.2, 146.0], [14.3, 146.0], [14.4, 146.0], [14.5, 147.0], [14.6, 147.0], [14.7, 148.0], [14.8, 148.0], [14.9, 148.0], [15.0, 149.0], [15.1, 149.0], [15.2, 149.0], [15.3, 150.0], [15.4, 150.0], [15.5, 150.0], [15.6, 151.0], [15.7, 151.0], [15.8, 152.0], [15.9, 152.0], [16.0, 152.0], [16.1, 152.0], [16.2, 153.0], [16.3, 153.0], [16.4, 153.0], [16.5, 154.0], [16.6, 154.0], [16.7, 154.0], [16.8, 155.0], [16.9, 155.0], [17.0, 155.0], [17.1, 155.0], [17.2, 156.0], [17.3, 156.0], [17.4, 156.0], [17.5, 157.0], [17.6, 157.0], [17.7, 157.0], [17.8, 157.0], [17.9, 158.0], [18.0, 158.0], [18.1, 158.0], [18.2, 158.0], [18.3, 159.0], [18.4, 159.0], [18.5, 159.0], [18.6, 160.0], [18.7, 160.0], [18.8, 160.0], [18.9, 160.0], [19.0, 161.0], [19.1, 161.0], [19.2, 161.0], [19.3, 161.0], [19.4, 162.0], [19.5, 162.0], [19.6, 162.0], [19.7, 163.0], [19.8, 163.0], [19.9, 163.0], [20.0, 163.0], [20.1, 164.0], [20.2, 164.0], [20.3, 164.0], [20.4, 164.0], [20.5, 165.0], [20.6, 165.0], [20.7, 165.0], [20.8, 166.0], [20.9, 166.0], [21.0, 166.0], [21.1, 166.0], [21.2, 166.0], [21.3, 167.0], [21.4, 167.0], [21.5, 167.0], [21.6, 167.0], [21.7, 168.0], [21.8, 168.0], [21.9, 168.0], [22.0, 168.0], [22.1, 168.0], [22.2, 169.0], [22.3, 169.0], [22.4, 169.0], [22.5, 169.0], [22.6, 169.0], [22.7, 170.0], [22.8, 170.0], [22.9, 170.0], [23.0, 170.0], [23.1, 170.0], [23.2, 171.0], [23.3, 171.0], [23.4, 171.0], [23.5, 172.0], [23.6, 172.0], [23.7, 172.0], [23.8, 172.0], [23.9, 173.0], [24.0, 173.0], [24.1, 173.0], [24.2, 173.0], [24.3, 173.0], [24.4, 174.0], [24.5, 174.0], [24.6, 174.0], [24.7, 174.0], [24.8, 175.0], [24.9, 175.0], [25.0, 175.0], [25.1, 175.0], [25.2, 176.0], [25.3, 176.0], [25.4, 176.0], [25.5, 176.0], [25.6, 177.0], [25.7, 177.0], [25.8, 177.0], [25.9, 177.0], [26.0, 177.0], [26.1, 178.0], [26.2, 178.0], [26.3, 178.0], [26.4, 178.0], [26.5, 178.0], [26.6, 179.0], [26.7, 179.0], [26.8, 179.0], [26.9, 179.0], [27.0, 180.0], [27.1, 180.0], [27.2, 180.0], [27.3, 180.0], [27.4, 180.0], [27.5, 181.0], [27.6, 181.0], [27.7, 181.0], [27.8, 181.0], [27.9, 181.0], [28.0, 181.0], [28.1, 182.0], [28.2, 182.0], [28.3, 182.0], [28.4, 182.0], [28.5, 182.0], [28.6, 182.0], [28.7, 183.0], [28.8, 183.0], [28.9, 183.0], [29.0, 183.0], [29.1, 184.0], [29.2, 184.0], [29.3, 184.0], [29.4, 184.0], [29.5, 184.0], [29.6, 185.0], [29.7, 185.0], [29.8, 185.0], [29.9, 185.0], [30.0, 185.0], [30.1, 186.0], [30.2, 186.0], [30.3, 186.0], [30.4, 186.0], [30.5, 186.0], [30.6, 187.0], [30.7, 187.0], [30.8, 187.0], [30.9, 187.0], [31.0, 187.0], [31.1, 188.0], [31.2, 188.0], [31.3, 188.0], [31.4, 188.0], [31.5, 188.0], [31.6, 189.0], [31.7, 189.0], [31.8, 189.0], [31.9, 189.0], [32.0, 189.0], [32.1, 190.0], [32.2, 190.0], [32.3, 190.0], [32.4, 190.0], [32.5, 190.0], [32.6, 191.0], [32.7, 191.0], [32.8, 191.0], [32.9, 191.0], [33.0, 191.0], [33.1, 192.0], [33.2, 192.0], [33.3, 192.0], [33.4, 192.0], [33.5, 192.0], [33.6, 192.0], [33.7, 193.0], [33.8, 193.0], [33.9, 193.0], [34.0, 193.0], [34.1, 193.0], [34.2, 193.0], [34.3, 194.0], [34.4, 194.0], [34.5, 194.0], [34.6, 194.0], [34.7, 194.0], [34.8, 195.0], [34.9, 195.0], [35.0, 195.0], [35.1, 195.0], [35.2, 195.0], [35.3, 196.0], [35.4, 196.0], [35.5, 196.0], [35.6, 196.0], [35.7, 196.0], [35.8, 196.0], [35.9, 197.0], [36.0, 197.0], [36.1, 197.0], [36.2, 197.0], [36.3, 197.0], [36.4, 198.0], [36.5, 198.0], [36.6, 198.0], [36.7, 198.0], [36.8, 198.0], [36.9, 199.0], [37.0, 199.0], [37.1, 199.0], [37.2, 199.0], [37.3, 199.0], [37.4, 199.0], [37.5, 200.0], [37.6, 200.0], [37.7, 200.0], [37.8, 200.0], [37.9, 200.0], [38.0, 200.0], [38.1, 201.0], [38.2, 201.0], [38.3, 201.0], [38.4, 201.0], [38.5, 201.0], [38.6, 201.0], [38.7, 202.0], [38.8, 202.0], [38.9, 202.0], [39.0, 202.0], [39.1, 202.0], [39.2, 203.0], [39.3, 203.0], [39.4, 203.0], [39.5, 203.0], [39.6, 203.0], [39.7, 204.0], [39.8, 204.0], [39.9, 204.0], [40.0, 204.0], [40.1, 205.0], [40.2, 205.0], [40.3, 205.0], [40.4, 205.0], [40.5, 206.0], [40.6, 206.0], [40.7, 206.0], [40.8, 206.0], [40.9, 206.0], [41.0, 207.0], [41.1, 207.0], [41.2, 207.0], [41.3, 207.0], [41.4, 208.0], [41.5, 208.0], [41.6, 208.0], [41.7, 208.0], [41.8, 208.0], [41.9, 209.0], [42.0, 209.0], [42.1, 209.0], [42.2, 209.0], [42.3, 210.0], [42.4, 210.0], [42.5, 210.0], [42.6, 210.0], [42.7, 211.0], [42.8, 211.0], [42.9, 211.0], [43.0, 212.0], [43.1, 212.0], [43.2, 212.0], [43.3, 213.0], [43.4, 213.0], [43.5, 213.0], [43.6, 213.0], [43.7, 214.0], [43.8, 214.0], [43.9, 214.0], [44.0, 214.0], [44.1, 214.0], [44.2, 215.0], [44.3, 215.0], [44.4, 216.0], [44.5, 216.0], [44.6, 216.0], [44.7, 216.0], [44.8, 216.0], [44.9, 217.0], [45.0, 217.0], [45.1, 217.0], [45.2, 217.0], [45.3, 218.0], [45.4, 218.0], [45.5, 218.0], [45.6, 218.0], [45.7, 219.0], [45.8, 219.0], [45.9, 219.0], [46.0, 219.0], [46.1, 219.0], [46.2, 220.0], [46.3, 220.0], [46.4, 220.0], [46.5, 220.0], [46.6, 221.0], [46.7, 221.0], [46.8, 221.0], [46.9, 221.0], [47.0, 222.0], [47.1, 222.0], [47.2, 222.0], [47.3, 222.0], [47.4, 223.0], [47.5, 223.0], [47.6, 223.0], [47.7, 223.0], [47.8, 223.0], [47.9, 224.0], [48.0, 224.0], [48.1, 224.0], [48.2, 225.0], [48.3, 225.0], [48.4, 225.0], [48.5, 225.0], [48.6, 225.0], [48.7, 226.0], [48.8, 226.0], [48.9, 226.0], [49.0, 226.0], [49.1, 227.0], [49.2, 227.0], [49.3, 227.0], [49.4, 227.0], [49.5, 228.0], [49.6, 228.0], [49.7, 228.0], [49.8, 228.0], [49.9, 228.0], [50.0, 229.0], [50.1, 229.0], [50.2, 229.0], [50.3, 229.0], [50.4, 229.0], [50.5, 229.0], [50.6, 230.0], [50.7, 230.0], [50.8, 230.0], [50.9, 230.0], [51.0, 231.0], [51.1, 231.0], [51.2, 231.0], [51.3, 231.0], [51.4, 231.0], [51.5, 232.0], [51.6, 232.0], [51.7, 232.0], [51.8, 232.0], [51.9, 232.0], [52.0, 233.0], [52.1, 233.0], [52.2, 233.0], [52.3, 233.0], [52.4, 233.0], [52.5, 234.0], [52.6, 234.0], [52.7, 234.0], [52.8, 234.0], [52.9, 235.0], [53.0, 235.0], [53.1, 235.0], [53.2, 235.0], [53.3, 235.0], [53.4, 236.0], [53.5, 236.0], [53.6, 236.0], [53.7, 236.0], [53.8, 236.0], [53.9, 237.0], [54.0, 237.0], [54.1, 237.0], [54.2, 237.0], [54.3, 237.0], [54.4, 238.0], [54.5, 238.0], [54.6, 238.0], [54.7, 238.0], [54.8, 238.0], [54.9, 239.0], [55.0, 239.0], [55.1, 239.0], [55.2, 239.0], [55.3, 239.0], [55.4, 240.0], [55.5, 240.0], [55.6, 240.0], [55.7, 240.0], [55.8, 240.0], [55.9, 241.0], [56.0, 241.0], [56.1, 241.0], [56.2, 241.0], [56.3, 241.0], [56.4, 242.0], [56.5, 242.0], [56.6, 242.0], [56.7, 242.0], [56.8, 242.0], [56.9, 243.0], [57.0, 243.0], [57.1, 243.0], [57.2, 243.0], [57.3, 243.0], [57.4, 244.0], [57.5, 244.0], [57.6, 244.0], [57.7, 244.0], [57.8, 245.0], [57.9, 245.0], [58.0, 245.0], [58.1, 245.0], [58.2, 245.0], [58.3, 246.0], [58.4, 246.0], [58.5, 246.0], [58.6, 246.0], [58.7, 247.0], [58.8, 247.0], [58.9, 247.0], [59.0, 247.0], [59.1, 248.0], [59.2, 248.0], [59.3, 248.0], [59.4, 248.0], [59.5, 249.0], [59.6, 249.0], [59.7, 249.0], [59.8, 249.0], [59.9, 250.0], [60.0, 250.0], [60.1, 250.0], [60.2, 250.0], [60.3, 251.0], [60.4, 251.0], [60.5, 251.0], [60.6, 251.0], [60.7, 252.0], [60.8, 252.0], [60.9, 252.0], [61.0, 252.0], [61.1, 253.0], [61.2, 253.0], [61.3, 253.0], [61.4, 253.0], [61.5, 254.0], [61.6, 254.0], [61.7, 254.0], [61.8, 254.0], [61.9, 255.0], [62.0, 255.0], [62.1, 255.0], [62.2, 255.0], [62.3, 256.0], [62.4, 256.0], [62.5, 256.0], [62.6, 256.0], [62.7, 257.0], [62.8, 257.0], [62.9, 257.0], [63.0, 257.0], [63.1, 258.0], [63.2, 258.0], [63.3, 258.0], [63.4, 259.0], [63.5, 259.0], [63.6, 259.0], [63.7, 259.0], [63.8, 260.0], [63.9, 260.0], [64.0, 260.0], [64.1, 261.0], [64.2, 261.0], [64.3, 261.0], [64.4, 261.0], [64.5, 262.0], [64.6, 262.0], [64.7, 262.0], [64.8, 263.0], [64.9, 263.0], [65.0, 263.0], [65.1, 263.0], [65.2, 264.0], [65.3, 264.0], [65.4, 264.0], [65.5, 265.0], [65.6, 265.0], [65.7, 265.0], [65.8, 266.0], [65.9, 266.0], [66.0, 266.0], [66.1, 266.0], [66.2, 267.0], [66.3, 267.0], [66.4, 267.0], [66.5, 268.0], [66.6, 268.0], [66.7, 268.0], [66.8, 269.0], [66.9, 269.0], [67.0, 269.0], [67.1, 270.0], [67.2, 270.0], [67.3, 270.0], [67.4, 271.0], [67.5, 271.0], [67.6, 271.0], [67.7, 272.0], [67.8, 272.0], [67.9, 272.0], [68.0, 273.0], [68.1, 273.0], [68.2, 273.0], [68.3, 274.0], [68.4, 274.0], [68.5, 275.0], [68.6, 275.0], [68.7, 275.0], [68.8, 276.0], [68.9, 276.0], [69.0, 277.0], [69.1, 277.0], [69.2, 277.0], [69.3, 278.0], [69.4, 278.0], [69.5, 278.0], [69.6, 278.0], [69.7, 279.0], [69.8, 279.0], [69.9, 279.0], [70.0, 280.0], [70.1, 280.0], [70.2, 280.0], [70.3, 280.0], [70.4, 281.0], [70.5, 281.0], [70.6, 281.0], [70.7, 282.0], [70.8, 282.0], [70.9, 282.0], [71.0, 283.0], [71.1, 283.0], [71.2, 283.0], [71.3, 284.0], [71.4, 284.0], [71.5, 284.0], [71.6, 285.0], [71.7, 285.0], [71.8, 286.0], [71.9, 286.0], [72.0, 287.0], [72.1, 287.0], [72.2, 287.0], [72.3, 288.0], [72.4, 288.0], [72.5, 288.0], [72.6, 289.0], [72.7, 289.0], [72.8, 290.0], [72.9, 290.0], [73.0, 291.0], [73.1, 291.0], [73.2, 291.0], [73.3, 292.0], [73.4, 292.0], [73.5, 292.0], [73.6, 293.0], [73.7, 293.0], [73.8, 294.0], [73.9, 294.0], [74.0, 294.0], [74.1, 295.0], [74.2, 295.0], [74.3, 296.0], [74.4, 296.0], [74.5, 296.0], [74.6, 297.0], [74.7, 297.0], [74.8, 298.0], [74.9, 298.0], [75.0, 299.0], [75.1, 299.0], [75.2, 300.0], [75.3, 300.0], [75.4, 301.0], [75.5, 301.0], [75.6, 302.0], [75.7, 302.0], [75.8, 303.0], [75.9, 303.0], [76.0, 304.0], [76.1, 304.0], [76.2, 305.0], [76.3, 305.0], [76.4, 306.0], [76.5, 306.0], [76.6, 307.0], [76.7, 308.0], [76.8, 308.0], [76.9, 308.0], [77.0, 309.0], [77.1, 309.0], [77.2, 309.0], [77.3, 310.0], [77.4, 310.0], [77.5, 311.0], [77.6, 312.0], [77.7, 312.0], [77.8, 313.0], [77.9, 313.0], [78.0, 314.0], [78.1, 314.0], [78.2, 315.0], [78.3, 316.0], [78.4, 316.0], [78.5, 317.0], [78.6, 317.0], [78.7, 318.0], [78.8, 318.0], [78.9, 319.0], [79.0, 319.0], [79.1, 320.0], [79.2, 321.0], [79.3, 321.0], [79.4, 322.0], [79.5, 322.0], [79.6, 323.0], [79.7, 323.0], [79.8, 324.0], [79.9, 324.0], [80.0, 325.0], [80.1, 326.0], [80.2, 326.0], [80.3, 327.0], [80.4, 328.0], [80.5, 328.0], [80.6, 329.0], [80.7, 330.0], [80.8, 330.0], [80.9, 331.0], [81.0, 332.0], [81.1, 333.0], [81.2, 333.0], [81.3, 334.0], [81.4, 335.0], [81.5, 335.0], [81.6, 336.0], [81.7, 337.0], [81.8, 338.0], [81.9, 338.0], [82.0, 339.0], [82.1, 339.0], [82.2, 340.0], [82.3, 341.0], [82.4, 341.0], [82.5, 342.0], [82.6, 343.0], [82.7, 343.0], [82.8, 344.0], [82.9, 344.0], [83.0, 345.0], [83.1, 346.0], [83.2, 347.0], [83.3, 347.0], [83.4, 348.0], [83.5, 348.0], [83.6, 349.0], [83.7, 350.0], [83.8, 351.0], [83.9, 351.0], [84.0, 352.0], [84.1, 353.0], [84.2, 354.0], [84.3, 354.0], [84.4, 355.0], [84.5, 356.0], [84.6, 357.0], [84.7, 357.0], [84.8, 358.0], [84.9, 358.0], [85.0, 359.0], [85.1, 360.0], [85.2, 361.0], [85.3, 362.0], [85.4, 363.0], [85.5, 364.0], [85.6, 364.0], [85.7, 365.0], [85.8, 366.0], [85.9, 367.0], [86.0, 368.0], [86.1, 369.0], [86.2, 370.0], [86.3, 370.0], [86.4, 371.0], [86.5, 372.0], [86.6, 373.0], [86.7, 374.0], [86.8, 375.0], [86.9, 376.0], [87.0, 377.0], [87.1, 377.0], [87.2, 378.0], [87.3, 379.0], [87.4, 380.0], [87.5, 381.0], [87.6, 382.0], [87.7, 382.0], [87.8, 383.0], [87.9, 384.0], [88.0, 385.0], [88.1, 386.0], [88.2, 387.0], [88.3, 388.0], [88.4, 389.0], [88.5, 390.0], [88.6, 391.0], [88.7, 392.0], [88.8, 393.0], [88.9, 393.0], [89.0, 394.0], [89.1, 395.0], [89.2, 396.0], [89.3, 397.0], [89.4, 398.0], [89.5, 399.0], [89.6, 400.0], [89.7, 401.0], [89.8, 402.0], [89.9, 402.0], [90.0, 403.0], [90.1, 404.0], [90.2, 405.0], [90.3, 406.0], [90.4, 407.0], [90.5, 407.0], [90.6, 409.0], [90.7, 409.0], [90.8, 410.0], [90.9, 411.0], [91.0, 411.0], [91.1, 412.0], [91.2, 413.0], [91.3, 413.0], [91.4, 414.0], [91.5, 415.0], [91.6, 416.0], [91.7, 416.0], [91.8, 417.0], [91.9, 418.0], [92.0, 419.0], [92.1, 420.0], [92.2, 421.0], [92.3, 422.0], [92.4, 423.0], [92.5, 425.0], [92.6, 426.0], [92.7, 427.0], [92.8, 428.0], [92.9, 429.0], [93.0, 430.0], [93.1, 431.0], [93.2, 432.0], [93.3, 434.0], [93.4, 435.0], [93.5, 436.0], [93.6, 437.0], [93.7, 438.0], [93.8, 439.0], [93.9, 441.0], [94.0, 442.0], [94.1, 443.0], [94.2, 445.0], [94.3, 446.0], [94.4, 447.0], [94.5, 448.0], [94.6, 450.0], [94.7, 452.0], [94.8, 453.0], [94.9, 455.0], [95.0, 456.0], [95.1, 457.0], [95.2, 458.0], [95.3, 459.0], [95.4, 461.0], [95.5, 463.0], [95.6, 464.0], [95.7, 466.0], [95.8, 468.0], [95.9, 470.0], [96.0, 472.0], [96.1, 473.0], [96.2, 474.0], [96.3, 475.0], [96.4, 476.0], [96.5, 477.0], [96.6, 479.0], [96.7, 480.0], [96.8, 481.0], [96.9, 482.0], [97.0, 483.0], [97.1, 485.0], [97.2, 486.0], [97.3, 488.0], [97.4, 490.0], [97.5, 492.0], [97.6, 493.0], [97.7, 495.0], [97.8, 496.0], [97.9, 498.0], [98.0, 499.0], [98.1, 501.0], [98.2, 503.0], [98.3, 505.0], [98.4, 506.0], [98.5, 509.0], [98.6, 511.0], [98.7, 515.0], [98.8, 517.0], [98.9, 520.0], [99.0, 525.0], [99.1, 528.0], [99.2, 531.0], [99.3, 535.0], [99.4, 538.0], [99.5, 540.0], [99.6, 547.0], [99.7, 552.0], [99.8, 569.0], [99.9, 601.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 8816.0, "series": [{"data": [[0.0, 1260.0], [1100.0, 1.0], [300.0, 3377.0], [600.0, 25.0], [100.0, 7514.0], [400.0, 1977.0], [200.0, 8816.0], [500.0, 441.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 454.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 22957.0, "series": [{"data": [[0.0, 22957.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 454.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 44.10043668122272, "minX": 1.79686746E12, "maxY": 50.0, "series": [{"data": [[1.79686752E12, 50.0], [1.79686758E12, 49.81699742463261], [1.79686746E12, 44.10043668122272]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686758E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 65.5, "minX": 1.0, "maxY": 476.5, "series": [{"data": [[32.0, 161.85714285714283], [33.0, 220.78571428571428], [34.0, 195.58974358974356], [35.0, 172.75609756097558], [36.0, 183.1025641025641], [37.0, 174.4883720930233], [38.0, 181.5454545454546], [39.0, 197.0952380952381], [40.0, 368.0769230769231], [41.0, 476.5], [42.0, 458.61538461538464], [43.0, 323.1935483870968], [44.0, 229.04878048780483], [45.0, 226.0263157894737], [46.0, 282.695652173913], [47.0, 335.80000000000007], [48.0, 252.97499999999994], [49.0, 242.07692307692307], [50.0, 248.4445949607146], [4.0, 243.0], [5.0, 244.0], [6.0, 243.0], [7.0, 247.0], [8.0, 188.42857142857147], [9.0, 65.5], [10.0, 91.03703703703702], [11.0, 80.04166666666666], [12.0, 144.52631578947367], [13.0, 220.1], [14.0, 129.4814814814815], [15.0, 85.66666666666669], [16.0, 98.38235294117646], [1.0, 240.0], [17.0, 159.78947368421055], [18.0, 194.8666666666667], [19.0, 218.52941176470588], [20.0, 172.31034482758622], [21.0, 123.2962962962963], [22.0, 151.7209302325581], [23.0, 101.21621621621621], [24.0, 193.3], [25.0, 218.20000000000005], [26.0, 136.40540540540542], [27.0, 167.28124999999997], [28.0, 212.17391304347825], [29.0, 195.54285714285714], [30.0, 151.35], [31.0, 158.55263157894737]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.90965785314598, 245.4389389603182]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 12228.6, "minX": 1.79686746E12, "maxY": 58532.25, "series": [{"data": [[1.79686752E12, 58532.25], [1.79686758E12, 30450.533333333333], [1.79686746E12, 19015.566666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686752E12, 37641.066666666666], [1.79686758E12, 19582.966666666667], [1.79686746E12, 12228.6]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686758E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 235.8188839848678, "minX": 1.79686746E12, "maxY": 267.87287724405684, "series": [{"data": [[1.79686752E12, 235.8188839848678], [1.79686758E12, 249.92107256476217], [1.79686746E12, 267.87287724405684]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686758E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 235.81242118537182, "minX": 1.79686746E12, "maxY": 267.85225618631745, "series": [{"data": [[1.79686752E12, 235.81242118537182], [1.79686758E12, 249.9162248144231], [1.79686746E12, 267.85225618631745]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686758E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79686746E12, "maxY": 2.2525473071324624, "series": [{"data": [[1.79686752E12, 0.6274432534678416], [1.79686758E12, 0.0], [1.79686746E12, 2.2525473071324624]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686758E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 25.0, "minX": 1.79686746E12, "maxY": 1131.0, "series": [{"data": [[1.79686752E12, 699.0], [1.79686758E12, 547.0], [1.79686746E12, 1131.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686752E12, 379.0], [1.79686758E12, 416.0], [1.79686746E12, 438.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686752E12, 528.0], [1.79686758E12, 505.97999999999956], [1.79686746E12, 552.77]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686752E12, 435.0], [1.79686758E12, 457.0], [1.79686746E12, 484.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686752E12, 45.0], [1.79686758E12, 52.0], [1.79686746E12, 25.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686752E12, 227.0], [1.79686758E12, 212.0], [1.79686746E12, 245.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686758E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 58.5, "minX": 96.0, "maxY": 482.0, "series": [{"data": [[96.0, 478.0], [102.0, 58.5], [105.0, 354.0], [108.0, 472.0], [114.0, 393.0], [118.0, 89.5], [117.0, 467.0], [122.0, 185.0], [121.0, 328.0], [120.0, 426.0], [123.0, 349.0], [126.0, 482.0], [125.0, 371.0], [134.0, 262.0], [130.0, 326.5], [128.0, 365.0], [131.0, 376.0], [143.0, 314.5], [138.0, 367.0], [150.0, 374.5], [149.0, 339.0], [151.0, 281.5], [145.0, 408.5], [156.0, 258.0], [152.0, 414.0], [162.0, 251.5], [166.0, 200.0], [163.0, 306.0], [168.0, 193.0], [173.0, 261.0], [170.0, 256.0], [171.0, 273.0], [181.0, 177.0], [177.0, 282.5], [183.0, 258.5], [176.0, 272.5], [182.0, 305.0], [178.0, 260.0], [186.0, 303.0], [185.0, 240.0], [187.0, 271.5], [191.0, 251.0], [188.0, 214.5], [189.0, 214.0], [197.0, 263.0], [193.0, 248.0], [194.0, 297.5], [198.0, 220.0], [192.0, 207.5], [201.0, 254.0], [205.0, 242.0], [204.0, 223.0], [206.0, 202.5], [210.0, 239.0], [215.0, 216.0], [208.0, 248.0], [214.0, 209.0], [220.0, 234.0], [223.0, 200.0], [222.0, 199.0], [231.0, 193.0], [227.0, 237.0], [224.0, 220.0], [226.0, 230.5], [229.0, 216.0], [228.0, 213.5], [239.0, 190.0], [233.0, 181.5], [240.0, 203.0], [241.0, 197.0], [251.0, 170.0], [248.0, 181.5], [258.0, 180.0], [263.0, 193.0], [260.0, 182.0], [257.0, 195.0], [270.0, 149.5], [269.0, 161.0], [273.0, 179.0], [272.0, 201.5], [285.0, 138.0], [279.0, 181.0], [290.0, 183.0], [304.0, 160.5], [314.0, 140.0], [352.0, 123.0], [381.0, 123.0], [465.0, 88.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 465.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 58.5, "minX": 96.0, "maxY": 481.5, "series": [{"data": [[96.0, 478.0], [102.0, 58.5], [105.0, 354.0], [108.0, 472.0], [114.0, 393.0], [118.0, 89.5], [117.0, 467.0], [122.0, 185.0], [121.0, 328.0], [120.0, 426.0], [123.0, 349.0], [126.0, 481.5], [125.0, 371.0], [134.0, 262.0], [130.0, 326.5], [128.0, 365.0], [131.0, 376.0], [143.0, 314.5], [138.0, 367.0], [150.0, 374.5], [149.0, 339.0], [151.0, 281.5], [145.0, 408.5], [156.0, 258.0], [152.0, 414.0], [162.0, 251.5], [166.0, 200.0], [163.0, 306.0], [168.0, 193.0], [173.0, 261.0], [170.0, 256.0], [171.0, 273.0], [181.0, 177.0], [177.0, 282.5], [183.0, 258.5], [176.0, 272.5], [182.0, 305.0], [178.0, 260.0], [186.0, 303.0], [185.0, 240.0], [187.0, 271.5], [191.0, 251.0], [188.0, 214.5], [189.0, 214.0], [197.0, 263.0], [193.0, 248.0], [194.0, 297.5], [198.0, 220.0], [192.0, 207.5], [201.0, 254.0], [205.0, 242.0], [204.0, 223.0], [206.0, 202.5], [210.0, 239.0], [215.0, 216.0], [208.0, 248.0], [214.0, 209.0], [220.0, 234.0], [223.0, 200.0], [222.0, 199.0], [231.0, 193.0], [227.0, 237.0], [224.0, 220.0], [226.0, 230.5], [229.0, 216.0], [228.0, 213.5], [239.0, 190.0], [233.0, 181.0], [240.0, 203.0], [241.0, 197.0], [251.0, 170.0], [248.0, 181.5], [258.0, 180.0], [263.0, 193.0], [260.0, 182.0], [257.0, 195.0], [270.0, 149.5], [269.0, 161.0], [273.0, 179.0], [272.0, 201.5], [285.0, 138.0], [279.0, 181.0], [290.0, 183.0], [304.0, 160.5], [314.0, 140.0], [352.0, 123.0], [381.0, 123.0], [465.0, 88.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 465.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 69.53333333333333, "minX": 1.79686746E12, "maxY": 211.46666666666667, "series": [{"data": [[1.79686752E12, 211.46666666666667], [1.79686758E12, 109.18333333333334], [1.79686746E12, 69.53333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686758E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 68.7, "minX": 1.79686746E12, "maxY": 211.46666666666667, "series": [{"data": [[1.79686752E12, 211.46666666666667], [1.79686758E12, 110.01666666666667], [1.79686746E12, 68.7]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686758E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 68.7, "minX": 1.79686746E12, "maxY": 211.46666666666667, "series": [{"data": [[1.79686752E12, 211.46666666666667], [1.79686758E12, 110.01666666666667], [1.79686746E12, 68.7]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686758E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 68.7, "minX": 1.79686746E12, "maxY": 211.46666666666667, "series": [{"data": [[1.79686752E12, 211.46666666666667], [1.79686758E12, 110.01666666666667], [1.79686746E12, 68.7]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686758E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

