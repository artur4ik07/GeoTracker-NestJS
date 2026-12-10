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
        data: {"result": {"minY": 22.0, "minX": 0.0, "maxY": 892.0, "series": [{"data": [[0.0, 22.0], [0.1, 51.0], [0.2, 59.0], [0.3, 62.0], [0.4, 64.0], [0.5, 67.0], [0.6, 70.0], [0.7, 71.0], [0.8, 72.0], [0.9, 75.0], [1.0, 77.0], [1.1, 79.0], [1.2, 80.0], [1.3, 82.0], [1.4, 84.0], [1.5, 86.0], [1.6, 87.0], [1.7, 89.0], [1.8, 90.0], [1.9, 91.0], [2.0, 92.0], [2.1, 93.0], [2.2, 95.0], [2.3, 96.0], [2.4, 97.0], [2.5, 99.0], [2.6, 100.0], [2.7, 101.0], [2.8, 103.0], [2.9, 104.0], [3.0, 105.0], [3.1, 106.0], [3.2, 107.0], [3.3, 108.0], [3.4, 109.0], [3.5, 110.0], [3.6, 111.0], [3.7, 111.0], [3.8, 113.0], [3.9, 114.0], [4.0, 114.0], [4.1, 115.0], [4.2, 115.0], [4.3, 116.0], [4.4, 117.0], [4.5, 117.0], [4.6, 118.0], [4.7, 119.0], [4.8, 120.0], [4.9, 121.0], [5.0, 121.0], [5.1, 122.0], [5.2, 123.0], [5.3, 123.0], [5.4, 125.0], [5.5, 125.0], [5.6, 126.0], [5.7, 127.0], [5.8, 128.0], [5.9, 129.0], [6.0, 129.0], [6.1, 130.0], [6.2, 130.0], [6.3, 131.0], [6.4, 131.0], [6.5, 132.0], [6.6, 133.0], [6.7, 133.0], [6.8, 133.0], [6.9, 134.0], [7.0, 134.0], [7.1, 135.0], [7.2, 136.0], [7.3, 136.0], [7.4, 136.0], [7.5, 137.0], [7.6, 137.0], [7.7, 137.0], [7.8, 138.0], [7.9, 138.0], [8.0, 139.0], [8.1, 139.0], [8.2, 140.0], [8.3, 140.0], [8.4, 141.0], [8.5, 141.0], [8.6, 142.0], [8.7, 142.0], [8.8, 142.0], [8.9, 143.0], [9.0, 143.0], [9.1, 144.0], [9.2, 144.0], [9.3, 144.0], [9.4, 145.0], [9.5, 145.0], [9.6, 146.0], [9.7, 146.0], [9.8, 146.0], [9.9, 147.0], [10.0, 147.0], [10.1, 148.0], [10.2, 148.0], [10.3, 148.0], [10.4, 149.0], [10.5, 149.0], [10.6, 149.0], [10.7, 150.0], [10.8, 150.0], [10.9, 150.0], [11.0, 151.0], [11.1, 151.0], [11.2, 151.0], [11.3, 152.0], [11.4, 152.0], [11.5, 153.0], [11.6, 153.0], [11.7, 153.0], [11.8, 153.0], [11.9, 154.0], [12.0, 154.0], [12.1, 154.0], [12.2, 155.0], [12.3, 155.0], [12.4, 155.0], [12.5, 156.0], [12.6, 156.0], [12.7, 156.0], [12.8, 156.0], [12.9, 157.0], [13.0, 157.0], [13.1, 157.0], [13.2, 157.0], [13.3, 158.0], [13.4, 158.0], [13.5, 158.0], [13.6, 159.0], [13.7, 159.0], [13.8, 159.0], [13.9, 159.0], [14.0, 160.0], [14.1, 160.0], [14.2, 160.0], [14.3, 161.0], [14.4, 161.0], [14.5, 161.0], [14.6, 162.0], [14.7, 162.0], [14.8, 162.0], [14.9, 163.0], [15.0, 163.0], [15.1, 163.0], [15.2, 164.0], [15.3, 164.0], [15.4, 164.0], [15.5, 164.0], [15.6, 165.0], [15.7, 165.0], [15.8, 165.0], [15.9, 166.0], [16.0, 166.0], [16.1, 166.0], [16.2, 166.0], [16.3, 167.0], [16.4, 167.0], [16.5, 167.0], [16.6, 167.0], [16.7, 168.0], [16.8, 168.0], [16.9, 168.0], [17.0, 168.0], [17.1, 169.0], [17.2, 169.0], [17.3, 169.0], [17.4, 169.0], [17.5, 169.0], [17.6, 170.0], [17.7, 170.0], [17.8, 170.0], [17.9, 170.0], [18.0, 170.0], [18.1, 171.0], [18.2, 171.0], [18.3, 171.0], [18.4, 171.0], [18.5, 171.0], [18.6, 172.0], [18.7, 172.0], [18.8, 172.0], [18.9, 172.0], [19.0, 172.0], [19.1, 173.0], [19.2, 173.0], [19.3, 173.0], [19.4, 173.0], [19.5, 174.0], [19.6, 174.0], [19.7, 174.0], [19.8, 174.0], [19.9, 174.0], [20.0, 174.0], [20.1, 175.0], [20.2, 175.0], [20.3, 175.0], [20.4, 175.0], [20.5, 175.0], [20.6, 176.0], [20.7, 176.0], [20.8, 176.0], [20.9, 176.0], [21.0, 176.0], [21.1, 177.0], [21.2, 177.0], [21.3, 177.0], [21.4, 177.0], [21.5, 177.0], [21.6, 177.0], [21.7, 178.0], [21.8, 178.0], [21.9, 178.0], [22.0, 178.0], [22.1, 178.0], [22.2, 178.0], [22.3, 179.0], [22.4, 179.0], [22.5, 179.0], [22.6, 179.0], [22.7, 179.0], [22.8, 179.0], [22.9, 180.0], [23.0, 180.0], [23.1, 180.0], [23.2, 180.0], [23.3, 180.0], [23.4, 181.0], [23.5, 181.0], [23.6, 181.0], [23.7, 181.0], [23.8, 181.0], [23.9, 181.0], [24.0, 182.0], [24.1, 182.0], [24.2, 182.0], [24.3, 182.0], [24.4, 182.0], [24.5, 182.0], [24.6, 182.0], [24.7, 183.0], [24.8, 183.0], [24.9, 183.0], [25.0, 183.0], [25.1, 183.0], [25.2, 183.0], [25.3, 184.0], [25.4, 184.0], [25.5, 184.0], [25.6, 184.0], [25.7, 184.0], [25.8, 185.0], [25.9, 185.0], [26.0, 185.0], [26.1, 185.0], [26.2, 185.0], [26.3, 185.0], [26.4, 186.0], [26.5, 186.0], [26.6, 186.0], [26.7, 186.0], [26.8, 186.0], [26.9, 187.0], [27.0, 187.0], [27.1, 187.0], [27.2, 187.0], [27.3, 187.0], [27.4, 187.0], [27.5, 188.0], [27.6, 188.0], [27.7, 188.0], [27.8, 188.0], [27.9, 188.0], [28.0, 189.0], [28.1, 189.0], [28.2, 189.0], [28.3, 189.0], [28.4, 189.0], [28.5, 189.0], [28.6, 190.0], [28.7, 190.0], [28.8, 190.0], [28.9, 190.0], [29.0, 190.0], [29.1, 191.0], [29.2, 191.0], [29.3, 191.0], [29.4, 191.0], [29.5, 191.0], [29.6, 191.0], [29.7, 192.0], [29.8, 192.0], [29.9, 192.0], [30.0, 192.0], [30.1, 192.0], [30.2, 192.0], [30.3, 193.0], [30.4, 193.0], [30.5, 193.0], [30.6, 193.0], [30.7, 193.0], [30.8, 193.0], [30.9, 194.0], [31.0, 194.0], [31.1, 194.0], [31.2, 194.0], [31.3, 194.0], [31.4, 194.0], [31.5, 195.0], [31.6, 195.0], [31.7, 195.0], [31.8, 195.0], [31.9, 195.0], [32.0, 196.0], [32.1, 196.0], [32.2, 196.0], [32.3, 196.0], [32.4, 196.0], [32.5, 197.0], [32.6, 197.0], [32.7, 197.0], [32.8, 197.0], [32.9, 197.0], [33.0, 197.0], [33.1, 197.0], [33.2, 198.0], [33.3, 198.0], [33.4, 198.0], [33.5, 198.0], [33.6, 198.0], [33.7, 199.0], [33.8, 199.0], [33.9, 199.0], [34.0, 199.0], [34.1, 199.0], [34.2, 200.0], [34.3, 200.0], [34.4, 200.0], [34.5, 200.0], [34.6, 201.0], [34.7, 201.0], [34.8, 201.0], [34.9, 201.0], [35.0, 201.0], [35.1, 201.0], [35.2, 201.0], [35.3, 202.0], [35.4, 202.0], [35.5, 202.0], [35.6, 202.0], [35.7, 202.0], [35.8, 202.0], [35.9, 203.0], [36.0, 203.0], [36.1, 203.0], [36.2, 203.0], [36.3, 203.0], [36.4, 203.0], [36.5, 204.0], [36.6, 204.0], [36.7, 204.0], [36.8, 204.0], [36.9, 205.0], [37.0, 205.0], [37.1, 205.0], [37.2, 205.0], [37.3, 205.0], [37.4, 205.0], [37.5, 206.0], [37.6, 206.0], [37.7, 206.0], [37.8, 206.0], [37.9, 206.0], [38.0, 207.0], [38.1, 207.0], [38.2, 207.0], [38.3, 207.0], [38.4, 207.0], [38.5, 208.0], [38.6, 208.0], [38.7, 208.0], [38.8, 208.0], [38.9, 209.0], [39.0, 209.0], [39.1, 209.0], [39.2, 209.0], [39.3, 209.0], [39.4, 209.0], [39.5, 210.0], [39.6, 210.0], [39.7, 210.0], [39.8, 210.0], [39.9, 210.0], [40.0, 210.0], [40.1, 211.0], [40.2, 211.0], [40.3, 211.0], [40.4, 211.0], [40.5, 211.0], [40.6, 212.0], [40.7, 212.0], [40.8, 212.0], [40.9, 212.0], [41.0, 213.0], [41.1, 213.0], [41.2, 213.0], [41.3, 213.0], [41.4, 213.0], [41.5, 214.0], [41.6, 214.0], [41.7, 214.0], [41.8, 214.0], [41.9, 215.0], [42.0, 215.0], [42.1, 215.0], [42.2, 215.0], [42.3, 215.0], [42.4, 216.0], [42.5, 216.0], [42.6, 216.0], [42.7, 216.0], [42.8, 216.0], [42.9, 217.0], [43.0, 217.0], [43.1, 217.0], [43.2, 217.0], [43.3, 218.0], [43.4, 218.0], [43.5, 218.0], [43.6, 218.0], [43.7, 218.0], [43.8, 219.0], [43.9, 219.0], [44.0, 219.0], [44.1, 219.0], [44.2, 219.0], [44.3, 220.0], [44.4, 220.0], [44.5, 220.0], [44.6, 220.0], [44.7, 220.0], [44.8, 221.0], [44.9, 221.0], [45.0, 221.0], [45.1, 221.0], [45.2, 221.0], [45.3, 222.0], [45.4, 222.0], [45.5, 222.0], [45.6, 223.0], [45.7, 223.0], [45.8, 223.0], [45.9, 223.0], [46.0, 223.0], [46.1, 224.0], [46.2, 224.0], [46.3, 224.0], [46.4, 224.0], [46.5, 225.0], [46.6, 225.0], [46.7, 225.0], [46.8, 226.0], [46.9, 226.0], [47.0, 226.0], [47.1, 226.0], [47.2, 227.0], [47.3, 227.0], [47.4, 227.0], [47.5, 227.0], [47.6, 228.0], [47.7, 228.0], [47.8, 228.0], [47.9, 228.0], [48.0, 229.0], [48.1, 229.0], [48.2, 229.0], [48.3, 229.0], [48.4, 230.0], [48.5, 230.0], [48.6, 230.0], [48.7, 231.0], [48.8, 231.0], [48.9, 231.0], [49.0, 231.0], [49.1, 232.0], [49.2, 232.0], [49.3, 232.0], [49.4, 232.0], [49.5, 233.0], [49.6, 233.0], [49.7, 233.0], [49.8, 233.0], [49.9, 234.0], [50.0, 234.0], [50.1, 234.0], [50.2, 235.0], [50.3, 235.0], [50.4, 235.0], [50.5, 235.0], [50.6, 236.0], [50.7, 236.0], [50.8, 236.0], [50.9, 237.0], [51.0, 237.0], [51.1, 237.0], [51.2, 237.0], [51.3, 238.0], [51.4, 238.0], [51.5, 238.0], [51.6, 239.0], [51.7, 239.0], [51.8, 239.0], [51.9, 239.0], [52.0, 240.0], [52.1, 240.0], [52.2, 240.0], [52.3, 240.0], [52.4, 241.0], [52.5, 241.0], [52.6, 241.0], [52.7, 242.0], [52.8, 242.0], [52.9, 242.0], [53.0, 242.0], [53.1, 243.0], [53.2, 243.0], [53.3, 243.0], [53.4, 244.0], [53.5, 244.0], [53.6, 244.0], [53.7, 244.0], [53.8, 245.0], [53.9, 245.0], [54.0, 245.0], [54.1, 246.0], [54.2, 246.0], [54.3, 246.0], [54.4, 246.0], [54.5, 247.0], [54.6, 247.0], [54.7, 247.0], [54.8, 247.0], [54.9, 248.0], [55.0, 248.0], [55.1, 248.0], [55.2, 249.0], [55.3, 249.0], [55.4, 249.0], [55.5, 250.0], [55.6, 250.0], [55.7, 250.0], [55.8, 250.0], [55.9, 251.0], [56.0, 251.0], [56.1, 251.0], [56.2, 252.0], [56.3, 252.0], [56.4, 252.0], [56.5, 252.0], [56.6, 253.0], [56.7, 253.0], [56.8, 253.0], [56.9, 253.0], [57.0, 254.0], [57.1, 254.0], [57.2, 254.0], [57.3, 254.0], [57.4, 255.0], [57.5, 255.0], [57.6, 255.0], [57.7, 255.0], [57.8, 255.0], [57.9, 256.0], [58.0, 256.0], [58.1, 256.0], [58.2, 256.0], [58.3, 257.0], [58.4, 257.0], [58.5, 257.0], [58.6, 257.0], [58.7, 257.0], [58.8, 258.0], [58.9, 258.0], [59.0, 258.0], [59.1, 258.0], [59.2, 259.0], [59.3, 259.0], [59.4, 259.0], [59.5, 259.0], [59.6, 260.0], [59.7, 260.0], [59.8, 260.0], [59.9, 261.0], [60.0, 261.0], [60.1, 261.0], [60.2, 261.0], [60.3, 262.0], [60.4, 262.0], [60.5, 262.0], [60.6, 263.0], [60.7, 263.0], [60.8, 263.0], [60.9, 264.0], [61.0, 264.0], [61.1, 264.0], [61.2, 265.0], [61.3, 265.0], [61.4, 265.0], [61.5, 265.0], [61.6, 266.0], [61.7, 266.0], [61.8, 267.0], [61.9, 267.0], [62.0, 267.0], [62.1, 268.0], [62.2, 268.0], [62.3, 268.0], [62.4, 269.0], [62.5, 269.0], [62.6, 270.0], [62.7, 270.0], [62.8, 271.0], [62.9, 271.0], [63.0, 272.0], [63.1, 272.0], [63.2, 272.0], [63.3, 273.0], [63.4, 273.0], [63.5, 274.0], [63.6, 274.0], [63.7, 275.0], [63.8, 275.0], [63.9, 275.0], [64.0, 276.0], [64.1, 276.0], [64.2, 276.0], [64.3, 277.0], [64.4, 277.0], [64.5, 278.0], [64.6, 278.0], [64.7, 279.0], [64.8, 279.0], [64.9, 279.0], [65.0, 280.0], [65.1, 280.0], [65.2, 281.0], [65.3, 281.0], [65.4, 281.0], [65.5, 282.0], [65.6, 282.0], [65.7, 282.0], [65.8, 283.0], [65.9, 283.0], [66.0, 283.0], [66.1, 284.0], [66.2, 284.0], [66.3, 284.0], [66.4, 285.0], [66.5, 285.0], [66.6, 285.0], [66.7, 286.0], [66.8, 286.0], [66.9, 287.0], [67.0, 287.0], [67.1, 288.0], [67.2, 288.0], [67.3, 289.0], [67.4, 289.0], [67.5, 290.0], [67.6, 290.0], [67.7, 291.0], [67.8, 291.0], [67.9, 291.0], [68.0, 292.0], [68.1, 292.0], [68.2, 293.0], [68.3, 293.0], [68.4, 293.0], [68.5, 294.0], [68.6, 294.0], [68.7, 295.0], [68.8, 295.0], [68.9, 296.0], [69.0, 296.0], [69.1, 297.0], [69.2, 297.0], [69.3, 297.0], [69.4, 298.0], [69.5, 298.0], [69.6, 299.0], [69.7, 299.0], [69.8, 300.0], [69.9, 300.0], [70.0, 301.0], [70.1, 301.0], [70.2, 301.0], [70.3, 302.0], [70.4, 303.0], [70.5, 303.0], [70.6, 303.0], [70.7, 304.0], [70.8, 304.0], [70.9, 305.0], [71.0, 305.0], [71.1, 306.0], [71.2, 306.0], [71.3, 307.0], [71.4, 307.0], [71.5, 308.0], [71.6, 308.0], [71.7, 309.0], [71.8, 310.0], [71.9, 310.0], [72.0, 311.0], [72.1, 311.0], [72.2, 312.0], [72.3, 312.0], [72.4, 313.0], [72.5, 313.0], [72.6, 314.0], [72.7, 314.0], [72.8, 315.0], [72.9, 315.0], [73.0, 315.0], [73.1, 316.0], [73.2, 316.0], [73.3, 317.0], [73.4, 317.0], [73.5, 318.0], [73.6, 318.0], [73.7, 319.0], [73.8, 319.0], [73.9, 320.0], [74.0, 320.0], [74.1, 321.0], [74.2, 321.0], [74.3, 322.0], [74.4, 322.0], [74.5, 323.0], [74.6, 323.0], [74.7, 323.0], [74.8, 324.0], [74.9, 324.0], [75.0, 325.0], [75.1, 325.0], [75.2, 325.0], [75.3, 326.0], [75.4, 326.0], [75.5, 327.0], [75.6, 327.0], [75.7, 328.0], [75.8, 328.0], [75.9, 329.0], [76.0, 329.0], [76.1, 329.0], [76.2, 330.0], [76.3, 330.0], [76.4, 331.0], [76.5, 331.0], [76.6, 332.0], [76.7, 332.0], [76.8, 333.0], [76.9, 333.0], [77.0, 334.0], [77.1, 334.0], [77.2, 335.0], [77.3, 335.0], [77.4, 336.0], [77.5, 336.0], [77.6, 336.0], [77.7, 337.0], [77.8, 338.0], [77.9, 338.0], [78.0, 338.0], [78.1, 339.0], [78.2, 340.0], [78.3, 340.0], [78.4, 341.0], [78.5, 341.0], [78.6, 342.0], [78.7, 342.0], [78.8, 342.0], [78.9, 343.0], [79.0, 344.0], [79.1, 344.0], [79.2, 345.0], [79.3, 345.0], [79.4, 346.0], [79.5, 346.0], [79.6, 347.0], [79.7, 348.0], [79.8, 348.0], [79.9, 349.0], [80.0, 349.0], [80.1, 350.0], [80.2, 351.0], [80.3, 351.0], [80.4, 351.0], [80.5, 352.0], [80.6, 353.0], [80.7, 353.0], [80.8, 354.0], [80.9, 354.0], [81.0, 355.0], [81.1, 355.0], [81.2, 356.0], [81.3, 356.0], [81.4, 357.0], [81.5, 358.0], [81.6, 358.0], [81.7, 359.0], [81.8, 359.0], [81.9, 360.0], [82.0, 361.0], [82.1, 362.0], [82.2, 362.0], [82.3, 363.0], [82.4, 364.0], [82.5, 364.0], [82.6, 365.0], [82.7, 365.0], [82.8, 366.0], [82.9, 367.0], [83.0, 367.0], [83.1, 368.0], [83.2, 369.0], [83.3, 370.0], [83.4, 371.0], [83.5, 372.0], [83.6, 372.0], [83.7, 373.0], [83.8, 374.0], [83.9, 374.0], [84.0, 375.0], [84.1, 376.0], [84.2, 376.0], [84.3, 377.0], [84.4, 378.0], [84.5, 379.0], [84.6, 379.0], [84.7, 380.0], [84.8, 381.0], [84.9, 382.0], [85.0, 383.0], [85.1, 384.0], [85.2, 385.0], [85.3, 386.0], [85.4, 387.0], [85.5, 388.0], [85.6, 390.0], [85.7, 391.0], [85.8, 392.0], [85.9, 393.0], [86.0, 394.0], [86.1, 395.0], [86.2, 396.0], [86.3, 397.0], [86.4, 398.0], [86.5, 399.0], [86.6, 400.0], [86.7, 400.0], [86.8, 402.0], [86.9, 403.0], [87.0, 404.0], [87.1, 404.0], [87.2, 405.0], [87.3, 407.0], [87.4, 408.0], [87.5, 408.0], [87.6, 409.0], [87.7, 411.0], [87.8, 412.0], [87.9, 412.0], [88.0, 413.0], [88.1, 414.0], [88.2, 415.0], [88.3, 415.0], [88.4, 416.0], [88.5, 417.0], [88.6, 418.0], [88.7, 420.0], [88.8, 421.0], [88.9, 422.0], [89.0, 423.0], [89.1, 424.0], [89.2, 425.0], [89.3, 426.0], [89.4, 427.0], [89.5, 428.0], [89.6, 429.0], [89.7, 431.0], [89.8, 432.0], [89.9, 433.0], [90.0, 435.0], [90.1, 436.0], [90.2, 437.0], [90.3, 438.0], [90.4, 439.0], [90.5, 441.0], [90.6, 442.0], [90.7, 443.0], [90.8, 444.0], [90.9, 446.0], [91.0, 447.0], [91.1, 448.0], [91.2, 449.0], [91.3, 450.0], [91.4, 452.0], [91.5, 453.0], [91.6, 455.0], [91.7, 456.0], [91.8, 457.0], [91.9, 458.0], [92.0, 460.0], [92.1, 462.0], [92.2, 463.0], [92.3, 465.0], [92.4, 466.0], [92.5, 468.0], [92.6, 469.0], [92.7, 471.0], [92.8, 472.0], [92.9, 473.0], [93.0, 475.0], [93.1, 476.0], [93.2, 477.0], [93.3, 479.0], [93.4, 481.0], [93.5, 483.0], [93.6, 485.0], [93.7, 486.0], [93.8, 488.0], [93.9, 490.0], [94.0, 491.0], [94.1, 493.0], [94.2, 495.0], [94.3, 497.0], [94.4, 499.0], [94.5, 501.0], [94.6, 502.0], [94.7, 504.0], [94.8, 505.0], [94.9, 507.0], [95.0, 508.0], [95.1, 510.0], [95.2, 512.0], [95.3, 514.0], [95.4, 515.0], [95.5, 518.0], [95.6, 520.0], [95.7, 522.0], [95.8, 524.0], [95.9, 527.0], [96.0, 529.0], [96.1, 532.0], [96.2, 533.0], [96.3, 535.0], [96.4, 536.0], [96.5, 538.0], [96.6, 540.0], [96.7, 542.0], [96.8, 544.0], [96.9, 547.0], [97.0, 550.0], [97.1, 552.0], [97.2, 553.0], [97.3, 556.0], [97.4, 558.0], [97.5, 562.0], [97.6, 564.0], [97.7, 569.0], [97.8, 572.0], [97.9, 574.0], [98.0, 576.0], [98.1, 578.0], [98.2, 580.0], [98.3, 583.0], [98.4, 585.0], [98.5, 587.0], [98.6, 590.0], [98.7, 592.0], [98.8, 594.0], [98.9, 597.0], [99.0, 601.0], [99.1, 607.0], [99.2, 610.0], [99.3, 614.0], [99.4, 617.0], [99.5, 622.0], [99.6, 629.0], [99.7, 633.0], [99.8, 635.0], [99.9, 646.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 7763.0, "series": [{"data": [[0.0, 563.0], [300.0, 3660.0], [600.0, 220.0], [700.0, 3.0], [400.0, 1710.0], [100.0, 6862.0], [200.0, 7763.0], [800.0, 3.0], [500.0, 984.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1200.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 20568.0, "series": [{"data": [[0.0, 20568.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1200.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 44.95531650806787, "minX": 1.7968659E12, "maxY": 50.0, "series": [{"data": [[1.79686596E12, 50.0], [1.79686602E12, 49.78614457831324], [1.7968659E12, 44.95531650806787]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686602E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 82.22727272727272, "minX": 1.0, "maxY": 416.34782608695656, "series": [{"data": [[32.0, 209.969696969697], [33.0, 265.77777777777777], [34.0, 278.97368421052624], [35.0, 212.86486486486487], [36.0, 196.50000000000006], [37.0, 198.0294117647059], [38.0, 242.45161290322582], [39.0, 227.2162162162162], [40.0, 215.85000000000002], [41.0, 201.20454545454547], [42.0, 188.20000000000002], [43.0, 201.6666666666666], [44.0, 256.74074074074076], [45.0, 287.7777777777777], [46.0, 252.94736842105263], [47.0, 356.4615384615385], [48.0, 406.25000000000006], [49.0, 416.34782608695656], [3.0, 299.5], [50.0, 268.38188649782865], [7.0, 413.0], [8.0, 98.91666666666667], [9.0, 82.22727272727272], [10.0, 118.91304347826087], [11.0, 138.63636363636363], [12.0, 176.35294117647058], [13.0, 126.36842105263158], [14.0, 226.0], [15.0, 162.44444444444446], [16.0, 220.2941176470588], [1.0, 288.0], [17.0, 106.16129032258065], [18.0, 175.43478260869568], [19.0, 136.70000000000002], [20.0, 117.83333333333331], [21.0, 98.81395348837208], [22.0, 130.30769230769232], [23.0, 109.1818181818182], [24.0, 156.31034482758622], [25.0, 226.8], [26.0, 206.64102564102566], [27.0, 152.51612903225808], [28.0, 187.90909090909082], [29.0, 159.57894736842104], [30.0, 168.55263157894734], [31.0, 167.0294117647059]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.824283351709205, 264.0554483645709]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 14340.866666666667, "minX": 1.7968659E12, "maxY": 52080.833333333336, "series": [{"data": [[1.79686596E12, 52080.833333333336], [1.79686602E12, 26035.266666666666], [1.7968659E12, 22299.766666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686596E12, 33493.666666666664], [1.79686602E12, 16743.866666666665], [1.7968659E12, 14340.866666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686602E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 238.69312544294817, "minX": 1.7968659E12, "maxY": 290.01592883740256, "series": [{"data": [[1.79686596E12, 265.6189548272827], [1.79686602E12, 238.69312544294817], [1.7968659E12, 290.01592883740256]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686602E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 238.6883416017009, "minX": 1.7968659E12, "maxY": 289.988001654944, "series": [{"data": [[1.79686596E12, 265.6117803365796], [1.79686602E12, 238.6883416017009], [1.7968659E12, 289.988001654944]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686602E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968659E12, "maxY": 1.8285064129085646, "series": [{"data": [[1.79686596E12, 0.8665190434012384], [1.79686602E12, 0.0], [1.7968659E12, 1.8285064129085646]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686602E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 22.0, "minX": 1.7968659E12, "maxY": 892.0, "series": [{"data": [[1.79686596E12, 892.0], [1.79686602E12, 519.0], [1.7968659E12, 874.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686596E12, 454.0], [1.79686602E12, 356.0], [1.7968659E12, 490.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686596E12, 593.0], [1.79686602E12, 466.5500000000002], [1.7968659E12, 630.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686596E12, 523.0], [1.79686602E12, 395.0], [1.7968659E12, 556.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686596E12, 57.0], [1.79686602E12, 68.0], [1.7968659E12, 22.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686596E12, 229.0], [1.79686602E12, 214.0], [1.7968659E12, 257.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686602E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 65.5, "minX": 1.0, "maxY": 597.0, "series": [{"data": [[18.0, 336.0], [80.0, 65.5], [83.0, 522.0], [81.0, 597.0], [89.0, 158.0], [94.0, 508.5], [93.0, 550.0], [97.0, 495.0], [98.0, 527.5], [103.0, 424.0], [102.0, 501.0], [105.0, 564.0], [109.0, 392.0], [108.0, 469.5], [110.0, 555.5], [115.0, 489.0], [112.0, 437.0], [118.0, 428.0], [116.0, 356.0], [125.0, 395.0], [134.0, 362.0], [133.0, 311.0], [131.0, 412.0], [142.0, 328.5], [140.0, 282.0], [146.0, 298.0], [147.0, 259.0], [154.0, 104.0], [155.0, 195.0], [156.0, 301.5], [157.0, 305.0], [153.0, 303.0], [159.0, 288.0], [164.0, 126.5], [167.0, 199.0], [162.0, 284.0], [160.0, 247.5], [165.0, 338.0], [161.0, 319.0], [163.0, 324.0], [173.0, 232.0], [171.0, 255.0], [174.0, 312.0], [169.0, 246.0], [182.0, 209.0], [177.0, 262.0], [178.0, 270.0], [185.0, 262.0], [187.0, 258.0], [195.0, 225.0], [194.0, 239.0], [196.0, 225.5], [201.0, 220.0], [207.0, 218.0], [206.0, 222.0], [203.0, 238.0], [204.0, 210.0], [211.0, 199.0], [215.0, 221.0], [214.0, 248.0], [218.0, 237.0], [219.0, 230.0], [223.0, 210.0], [216.0, 198.5], [220.0, 195.0], [230.0, 193.0], [227.0, 204.0], [235.0, 205.0], [237.0, 204.0], [238.0, 196.5], [244.0, 191.0], [240.0, 200.5], [243.0, 190.0], [252.0, 191.0], [1.0, 422.0], [256.0, 189.0], [259.0, 192.0], [260.0, 212.0], [272.0, 179.0], [278.0, 176.0], [277.0, 167.0], [286.0, 173.0], [280.0, 160.0], [299.0, 177.0], [302.0, 158.0], [312.0, 170.0], [305.0, 163.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 312.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 65.0, "minX": 1.0, "maxY": 597.0, "series": [{"data": [[18.0, 336.0], [80.0, 65.0], [83.0, 522.0], [81.0, 597.0], [89.0, 158.0], [94.0, 508.5], [93.0, 550.0], [97.0, 495.0], [98.0, 527.5], [103.0, 424.0], [102.0, 501.0], [105.0, 564.0], [109.0, 392.0], [108.0, 469.5], [110.0, 555.0], [115.0, 489.0], [112.0, 437.0], [118.0, 428.0], [116.0, 356.0], [125.0, 395.0], [134.0, 362.0], [133.0, 311.0], [131.0, 412.0], [142.0, 328.5], [140.0, 282.0], [146.0, 298.0], [147.0, 259.0], [154.0, 104.0], [155.0, 195.0], [156.0, 301.0], [157.0, 305.0], [153.0, 303.0], [159.0, 288.0], [164.0, 126.5], [167.0, 199.0], [162.0, 284.0], [160.0, 247.5], [165.0, 338.0], [161.0, 319.0], [163.0, 324.0], [173.0, 232.0], [171.0, 255.0], [174.0, 312.0], [169.0, 246.0], [182.0, 208.0], [177.0, 262.0], [178.0, 270.0], [185.0, 261.0], [187.0, 258.0], [195.0, 225.0], [194.0, 239.0], [196.0, 225.5], [201.0, 220.0], [207.0, 218.0], [206.0, 222.0], [203.0, 238.0], [204.0, 210.0], [211.0, 199.0], [215.0, 221.0], [214.0, 248.0], [218.0, 237.0], [219.0, 230.0], [223.0, 210.0], [216.0, 198.5], [220.0, 195.0], [230.0, 193.0], [227.0, 204.0], [235.0, 205.0], [237.0, 204.0], [238.0, 196.5], [244.0, 191.0], [240.0, 200.5], [243.0, 190.0], [252.0, 191.0], [1.0, 407.0], [256.0, 189.0], [259.0, 192.0], [260.0, 212.0], [272.0, 179.0], [278.0, 176.0], [277.0, 167.0], [286.0, 173.0], [280.0, 159.5], [299.0, 177.0], [302.0, 158.0], [312.0, 170.0], [305.0, 163.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 312.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 81.4, "minX": 1.7968659E12, "maxY": 188.16666666666666, "series": [{"data": [[1.79686596E12, 188.16666666666666], [1.79686602E12, 93.23333333333333], [1.7968659E12, 81.4]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686602E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 80.56666666666666, "minX": 1.7968659E12, "maxY": 188.16666666666666, "series": [{"data": [[1.79686596E12, 188.16666666666666], [1.79686602E12, 94.06666666666666], [1.7968659E12, 80.56666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686602E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 80.56666666666666, "minX": 1.7968659E12, "maxY": 188.16666666666666, "series": [{"data": [[1.79686596E12, 188.16666666666666], [1.79686602E12, 94.06666666666666], [1.7968659E12, 80.56666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686602E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 80.56666666666666, "minX": 1.7968659E12, "maxY": 188.16666666666666, "series": [{"data": [[1.79686596E12, 188.16666666666666], [1.79686602E12, 94.06666666666666], [1.7968659E12, 80.56666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686602E12, "title": "Total Transactions Per Second"}},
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

