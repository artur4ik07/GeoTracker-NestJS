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
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 815.0, "series": [{"data": [[0.0, 24.0], [0.1, 38.0], [0.2, 45.0], [0.3, 48.0], [0.4, 52.0], [0.5, 55.0], [0.6, 58.0], [0.7, 61.0], [0.8, 63.0], [0.9, 64.0], [1.0, 66.0], [1.1, 67.0], [1.2, 69.0], [1.3, 71.0], [1.4, 72.0], [1.5, 74.0], [1.6, 76.0], [1.7, 78.0], [1.8, 79.0], [1.9, 81.0], [2.0, 82.0], [2.1, 84.0], [2.2, 85.0], [2.3, 86.0], [2.4, 87.0], [2.5, 88.0], [2.6, 89.0], [2.7, 90.0], [2.8, 92.0], [2.9, 93.0], [3.0, 94.0], [3.1, 95.0], [3.2, 95.0], [3.3, 97.0], [3.4, 98.0], [3.5, 99.0], [3.6, 100.0], [3.7, 100.0], [3.8, 101.0], [3.9, 102.0], [4.0, 103.0], [4.1, 104.0], [4.2, 105.0], [4.3, 106.0], [4.4, 107.0], [4.5, 108.0], [4.6, 109.0], [4.7, 110.0], [4.8, 111.0], [4.9, 111.0], [5.0, 112.0], [5.1, 113.0], [5.2, 113.0], [5.3, 114.0], [5.4, 115.0], [5.5, 116.0], [5.6, 116.0], [5.7, 117.0], [5.8, 118.0], [5.9, 119.0], [6.0, 120.0], [6.1, 120.0], [6.2, 121.0], [6.3, 121.0], [6.4, 122.0], [6.5, 123.0], [6.6, 123.0], [6.7, 124.0], [6.8, 125.0], [6.9, 126.0], [7.0, 127.0], [7.1, 127.0], [7.2, 128.0], [7.3, 129.0], [7.4, 130.0], [7.5, 131.0], [7.6, 131.0], [7.7, 132.0], [7.8, 133.0], [7.9, 133.0], [8.0, 134.0], [8.1, 135.0], [8.2, 135.0], [8.3, 136.0], [8.4, 136.0], [8.5, 137.0], [8.6, 137.0], [8.7, 138.0], [8.8, 139.0], [8.9, 139.0], [9.0, 139.0], [9.1, 140.0], [9.2, 140.0], [9.3, 141.0], [9.4, 141.0], [9.5, 142.0], [9.6, 142.0], [9.7, 143.0], [9.8, 143.0], [9.9, 143.0], [10.0, 144.0], [10.1, 144.0], [10.2, 145.0], [10.3, 145.0], [10.4, 145.0], [10.5, 146.0], [10.6, 146.0], [10.7, 146.0], [10.8, 147.0], [10.9, 147.0], [11.0, 147.0], [11.1, 148.0], [11.2, 148.0], [11.3, 149.0], [11.4, 149.0], [11.5, 149.0], [11.6, 150.0], [11.7, 150.0], [11.8, 150.0], [11.9, 151.0], [12.0, 151.0], [12.1, 151.0], [12.2, 152.0], [12.3, 152.0], [12.4, 152.0], [12.5, 152.0], [12.6, 153.0], [12.7, 153.0], [12.8, 153.0], [12.9, 153.0], [13.0, 153.0], [13.1, 154.0], [13.2, 154.0], [13.3, 154.0], [13.4, 155.0], [13.5, 155.0], [13.6, 155.0], [13.7, 155.0], [13.8, 156.0], [13.9, 156.0], [14.0, 156.0], [14.1, 157.0], [14.2, 157.0], [14.3, 157.0], [14.4, 158.0], [14.5, 158.0], [14.6, 158.0], [14.7, 158.0], [14.8, 159.0], [14.9, 159.0], [15.0, 159.0], [15.1, 160.0], [15.2, 160.0], [15.3, 160.0], [15.4, 160.0], [15.5, 160.0], [15.6, 161.0], [15.7, 161.0], [15.8, 161.0], [15.9, 162.0], [16.0, 162.0], [16.1, 162.0], [16.2, 162.0], [16.3, 162.0], [16.4, 163.0], [16.5, 163.0], [16.6, 163.0], [16.7, 163.0], [16.8, 164.0], [16.9, 164.0], [17.0, 164.0], [17.1, 164.0], [17.2, 164.0], [17.3, 165.0], [17.4, 165.0], [17.5, 165.0], [17.6, 165.0], [17.7, 166.0], [17.8, 166.0], [17.9, 166.0], [18.0, 166.0], [18.1, 167.0], [18.2, 167.0], [18.3, 167.0], [18.4, 167.0], [18.5, 167.0], [18.6, 168.0], [18.7, 168.0], [18.8, 168.0], [18.9, 168.0], [19.0, 168.0], [19.1, 169.0], [19.2, 169.0], [19.3, 169.0], [19.4, 169.0], [19.5, 169.0], [19.6, 170.0], [19.7, 170.0], [19.8, 170.0], [19.9, 170.0], [20.0, 170.0], [20.1, 171.0], [20.2, 171.0], [20.3, 171.0], [20.4, 171.0], [20.5, 171.0], [20.6, 171.0], [20.7, 172.0], [20.8, 172.0], [20.9, 172.0], [21.0, 172.0], [21.1, 172.0], [21.2, 173.0], [21.3, 173.0], [21.4, 173.0], [21.5, 173.0], [21.6, 173.0], [21.7, 174.0], [21.8, 174.0], [21.9, 174.0], [22.0, 174.0], [22.1, 174.0], [22.2, 174.0], [22.3, 175.0], [22.4, 175.0], [22.5, 175.0], [22.6, 175.0], [22.7, 175.0], [22.8, 176.0], [22.9, 176.0], [23.0, 176.0], [23.1, 176.0], [23.2, 177.0], [23.3, 177.0], [23.4, 177.0], [23.5, 177.0], [23.6, 177.0], [23.7, 178.0], [23.8, 178.0], [23.9, 178.0], [24.0, 178.0], [24.1, 178.0], [24.2, 179.0], [24.3, 179.0], [24.4, 179.0], [24.5, 179.0], [24.6, 179.0], [24.7, 179.0], [24.8, 180.0], [24.9, 180.0], [25.0, 180.0], [25.1, 180.0], [25.2, 180.0], [25.3, 180.0], [25.4, 181.0], [25.5, 181.0], [25.6, 181.0], [25.7, 181.0], [25.8, 181.0], [25.9, 181.0], [26.0, 182.0], [26.1, 182.0], [26.2, 182.0], [26.3, 182.0], [26.4, 182.0], [26.5, 183.0], [26.6, 183.0], [26.7, 183.0], [26.8, 183.0], [26.9, 183.0], [27.0, 184.0], [27.1, 184.0], [27.2, 184.0], [27.3, 184.0], [27.4, 184.0], [27.5, 184.0], [27.6, 185.0], [27.7, 185.0], [27.8, 185.0], [27.9, 185.0], [28.0, 185.0], [28.1, 185.0], [28.2, 186.0], [28.3, 186.0], [28.4, 186.0], [28.5, 186.0], [28.6, 186.0], [28.7, 187.0], [28.8, 187.0], [28.9, 187.0], [29.0, 187.0], [29.1, 187.0], [29.2, 187.0], [29.3, 188.0], [29.4, 188.0], [29.5, 188.0], [29.6, 188.0], [29.7, 188.0], [29.8, 189.0], [29.9, 189.0], [30.0, 189.0], [30.1, 189.0], [30.2, 189.0], [30.3, 189.0], [30.4, 190.0], [30.5, 190.0], [30.6, 190.0], [30.7, 190.0], [30.8, 190.0], [30.9, 190.0], [31.0, 191.0], [31.1, 191.0], [31.2, 191.0], [31.3, 191.0], [31.4, 191.0], [31.5, 191.0], [31.6, 192.0], [31.7, 192.0], [31.8, 192.0], [31.9, 192.0], [32.0, 192.0], [32.1, 192.0], [32.2, 192.0], [32.3, 193.0], [32.4, 193.0], [32.5, 193.0], [32.6, 193.0], [32.7, 193.0], [32.8, 193.0], [32.9, 193.0], [33.0, 194.0], [33.1, 194.0], [33.2, 194.0], [33.3, 194.0], [33.4, 194.0], [33.5, 194.0], [33.6, 194.0], [33.7, 195.0], [33.8, 195.0], [33.9, 195.0], [34.0, 195.0], [34.1, 195.0], [34.2, 195.0], [34.3, 196.0], [34.4, 196.0], [34.5, 196.0], [34.6, 196.0], [34.7, 196.0], [34.8, 196.0], [34.9, 197.0], [35.0, 197.0], [35.1, 197.0], [35.2, 197.0], [35.3, 197.0], [35.4, 197.0], [35.5, 197.0], [35.6, 197.0], [35.7, 198.0], [35.8, 198.0], [35.9, 198.0], [36.0, 198.0], [36.1, 199.0], [36.2, 199.0], [36.3, 199.0], [36.4, 199.0], [36.5, 199.0], [36.6, 200.0], [36.7, 200.0], [36.8, 200.0], [36.9, 200.0], [37.0, 200.0], [37.1, 200.0], [37.2, 200.0], [37.3, 201.0], [37.4, 201.0], [37.5, 201.0], [37.6, 201.0], [37.7, 201.0], [37.8, 201.0], [37.9, 202.0], [38.0, 202.0], [38.1, 202.0], [38.2, 202.0], [38.3, 202.0], [38.4, 202.0], [38.5, 203.0], [38.6, 203.0], [38.7, 203.0], [38.8, 203.0], [38.9, 203.0], [39.0, 203.0], [39.1, 204.0], [39.2, 204.0], [39.3, 204.0], [39.4, 204.0], [39.5, 204.0], [39.6, 204.0], [39.7, 204.0], [39.8, 205.0], [39.9, 205.0], [40.0, 205.0], [40.1, 205.0], [40.2, 205.0], [40.3, 205.0], [40.4, 205.0], [40.5, 206.0], [40.6, 206.0], [40.7, 206.0], [40.8, 206.0], [40.9, 206.0], [41.0, 206.0], [41.1, 207.0], [41.2, 207.0], [41.3, 207.0], [41.4, 207.0], [41.5, 207.0], [41.6, 207.0], [41.7, 208.0], [41.8, 208.0], [41.9, 208.0], [42.0, 208.0], [42.1, 208.0], [42.2, 208.0], [42.3, 208.0], [42.4, 209.0], [42.5, 209.0], [42.6, 209.0], [42.7, 209.0], [42.8, 209.0], [42.9, 209.0], [43.0, 210.0], [43.1, 210.0], [43.2, 210.0], [43.3, 210.0], [43.4, 210.0], [43.5, 210.0], [43.6, 211.0], [43.7, 211.0], [43.8, 211.0], [43.9, 211.0], [44.0, 211.0], [44.1, 211.0], [44.2, 211.0], [44.3, 212.0], [44.4, 212.0], [44.5, 212.0], [44.6, 212.0], [44.7, 212.0], [44.8, 212.0], [44.9, 212.0], [45.0, 213.0], [45.1, 213.0], [45.2, 213.0], [45.3, 213.0], [45.4, 213.0], [45.5, 214.0], [45.6, 214.0], [45.7, 214.0], [45.8, 214.0], [45.9, 214.0], [46.0, 214.0], [46.1, 215.0], [46.2, 215.0], [46.3, 215.0], [46.4, 215.0], [46.5, 215.0], [46.6, 216.0], [46.7, 216.0], [46.8, 216.0], [46.9, 216.0], [47.0, 216.0], [47.1, 216.0], [47.2, 217.0], [47.3, 217.0], [47.4, 217.0], [47.5, 217.0], [47.6, 217.0], [47.7, 217.0], [47.8, 218.0], [47.9, 218.0], [48.0, 218.0], [48.1, 218.0], [48.2, 218.0], [48.3, 218.0], [48.4, 219.0], [48.5, 219.0], [48.6, 219.0], [48.7, 219.0], [48.8, 219.0], [48.9, 220.0], [49.0, 220.0], [49.1, 220.0], [49.2, 220.0], [49.3, 220.0], [49.4, 221.0], [49.5, 221.0], [49.6, 221.0], [49.7, 221.0], [49.8, 221.0], [49.9, 221.0], [50.0, 222.0], [50.1, 222.0], [50.2, 222.0], [50.3, 222.0], [50.4, 222.0], [50.5, 222.0], [50.6, 223.0], [50.7, 223.0], [50.8, 223.0], [50.9, 223.0], [51.0, 223.0], [51.1, 223.0], [51.2, 224.0], [51.3, 224.0], [51.4, 224.0], [51.5, 224.0], [51.6, 224.0], [51.7, 224.0], [51.8, 225.0], [51.9, 225.0], [52.0, 225.0], [52.1, 225.0], [52.2, 225.0], [52.3, 226.0], [52.4, 226.0], [52.5, 226.0], [52.6, 226.0], [52.7, 226.0], [52.8, 226.0], [52.9, 227.0], [53.0, 227.0], [53.1, 227.0], [53.2, 227.0], [53.3, 227.0], [53.4, 227.0], [53.5, 228.0], [53.6, 228.0], [53.7, 228.0], [53.8, 228.0], [53.9, 228.0], [54.0, 228.0], [54.1, 229.0], [54.2, 229.0], [54.3, 229.0], [54.4, 229.0], [54.5, 230.0], [54.6, 230.0], [54.7, 230.0], [54.8, 230.0], [54.9, 230.0], [55.0, 231.0], [55.1, 231.0], [55.2, 231.0], [55.3, 231.0], [55.4, 231.0], [55.5, 232.0], [55.6, 232.0], [55.7, 232.0], [55.8, 232.0], [55.9, 232.0], [56.0, 232.0], [56.1, 233.0], [56.2, 233.0], [56.3, 233.0], [56.4, 233.0], [56.5, 233.0], [56.6, 234.0], [56.7, 234.0], [56.8, 234.0], [56.9, 234.0], [57.0, 234.0], [57.1, 235.0], [57.2, 235.0], [57.3, 235.0], [57.4, 235.0], [57.5, 235.0], [57.6, 236.0], [57.7, 236.0], [57.8, 236.0], [57.9, 236.0], [58.0, 236.0], [58.1, 237.0], [58.2, 237.0], [58.3, 237.0], [58.4, 237.0], [58.5, 237.0], [58.6, 237.0], [58.7, 238.0], [58.8, 238.0], [58.9, 238.0], [59.0, 238.0], [59.1, 239.0], [59.2, 239.0], [59.3, 239.0], [59.4, 239.0], [59.5, 239.0], [59.6, 240.0], [59.7, 240.0], [59.8, 240.0], [59.9, 240.0], [60.0, 241.0], [60.1, 241.0], [60.2, 241.0], [60.3, 241.0], [60.4, 241.0], [60.5, 242.0], [60.6, 242.0], [60.7, 242.0], [60.8, 242.0], [60.9, 242.0], [61.0, 243.0], [61.1, 243.0], [61.2, 243.0], [61.3, 243.0], [61.4, 244.0], [61.5, 244.0], [61.6, 244.0], [61.7, 244.0], [61.8, 244.0], [61.9, 244.0], [62.0, 245.0], [62.1, 245.0], [62.2, 245.0], [62.3, 245.0], [62.4, 246.0], [62.5, 246.0], [62.6, 246.0], [62.7, 246.0], [62.8, 246.0], [62.9, 246.0], [63.0, 247.0], [63.1, 247.0], [63.2, 247.0], [63.3, 247.0], [63.4, 248.0], [63.5, 248.0], [63.6, 248.0], [63.7, 248.0], [63.8, 248.0], [63.9, 249.0], [64.0, 249.0], [64.1, 249.0], [64.2, 249.0], [64.3, 250.0], [64.4, 250.0], [64.5, 250.0], [64.6, 251.0], [64.7, 251.0], [64.8, 251.0], [64.9, 251.0], [65.0, 251.0], [65.1, 252.0], [65.2, 252.0], [65.3, 252.0], [65.4, 253.0], [65.5, 253.0], [65.6, 253.0], [65.7, 254.0], [65.8, 254.0], [65.9, 254.0], [66.0, 254.0], [66.1, 255.0], [66.2, 255.0], [66.3, 255.0], [66.4, 255.0], [66.5, 256.0], [66.6, 256.0], [66.7, 256.0], [66.8, 257.0], [66.9, 257.0], [67.0, 257.0], [67.1, 258.0], [67.2, 258.0], [67.3, 258.0], [67.4, 259.0], [67.5, 259.0], [67.6, 259.0], [67.7, 260.0], [67.8, 260.0], [67.9, 260.0], [68.0, 261.0], [68.1, 261.0], [68.2, 262.0], [68.3, 262.0], [68.4, 262.0], [68.5, 262.0], [68.6, 263.0], [68.7, 263.0], [68.8, 263.0], [68.9, 264.0], [69.0, 264.0], [69.1, 265.0], [69.2, 265.0], [69.3, 265.0], [69.4, 266.0], [69.5, 266.0], [69.6, 267.0], [69.7, 267.0], [69.8, 267.0], [69.9, 268.0], [70.0, 268.0], [70.1, 269.0], [70.2, 269.0], [70.3, 269.0], [70.4, 270.0], [70.5, 270.0], [70.6, 270.0], [70.7, 271.0], [70.8, 271.0], [70.9, 272.0], [71.0, 272.0], [71.1, 273.0], [71.2, 273.0], [71.3, 273.0], [71.4, 274.0], [71.5, 274.0], [71.6, 274.0], [71.7, 275.0], [71.8, 275.0], [71.9, 276.0], [72.0, 276.0], [72.1, 276.0], [72.2, 276.0], [72.3, 277.0], [72.4, 277.0], [72.5, 278.0], [72.6, 278.0], [72.7, 278.0], [72.8, 279.0], [72.9, 279.0], [73.0, 280.0], [73.1, 280.0], [73.2, 280.0], [73.3, 281.0], [73.4, 281.0], [73.5, 281.0], [73.6, 282.0], [73.7, 282.0], [73.8, 283.0], [73.9, 283.0], [74.0, 284.0], [74.1, 284.0], [74.2, 285.0], [74.3, 285.0], [74.4, 285.0], [74.5, 286.0], [74.6, 286.0], [74.7, 287.0], [74.8, 287.0], [74.9, 288.0], [75.0, 288.0], [75.1, 288.0], [75.2, 289.0], [75.3, 289.0], [75.4, 290.0], [75.5, 290.0], [75.6, 291.0], [75.7, 291.0], [75.8, 291.0], [75.9, 292.0], [76.0, 292.0], [76.1, 293.0], [76.2, 293.0], [76.3, 294.0], [76.4, 295.0], [76.5, 296.0], [76.6, 296.0], [76.7, 297.0], [76.8, 298.0], [76.9, 298.0], [77.0, 299.0], [77.1, 299.0], [77.2, 300.0], [77.3, 300.0], [77.4, 301.0], [77.5, 301.0], [77.6, 302.0], [77.7, 303.0], [77.8, 303.0], [77.9, 304.0], [78.0, 304.0], [78.1, 305.0], [78.2, 305.0], [78.3, 306.0], [78.4, 307.0], [78.5, 307.0], [78.6, 308.0], [78.7, 309.0], [78.8, 309.0], [78.9, 310.0], [79.0, 310.0], [79.1, 311.0], [79.2, 311.0], [79.3, 312.0], [79.4, 313.0], [79.5, 313.0], [79.6, 314.0], [79.7, 314.0], [79.8, 314.0], [79.9, 315.0], [80.0, 316.0], [80.1, 316.0], [80.2, 316.0], [80.3, 317.0], [80.4, 318.0], [80.5, 318.0], [80.6, 319.0], [80.7, 319.0], [80.8, 320.0], [80.9, 320.0], [81.0, 321.0], [81.1, 321.0], [81.2, 322.0], [81.3, 323.0], [81.4, 323.0], [81.5, 324.0], [81.6, 325.0], [81.7, 325.0], [81.8, 326.0], [81.9, 326.0], [82.0, 327.0], [82.1, 327.0], [82.2, 328.0], [82.3, 328.0], [82.4, 329.0], [82.5, 329.0], [82.6, 330.0], [82.7, 330.0], [82.8, 331.0], [82.9, 331.0], [83.0, 332.0], [83.1, 332.0], [83.2, 333.0], [83.3, 333.0], [83.4, 334.0], [83.5, 334.0], [83.6, 335.0], [83.7, 335.0], [83.8, 336.0], [83.9, 336.0], [84.0, 337.0], [84.1, 337.0], [84.2, 338.0], [84.3, 338.0], [84.4, 339.0], [84.5, 339.0], [84.6, 340.0], [84.7, 340.0], [84.8, 341.0], [84.9, 341.0], [85.0, 342.0], [85.1, 342.0], [85.2, 343.0], [85.3, 343.0], [85.4, 344.0], [85.5, 344.0], [85.6, 345.0], [85.7, 346.0], [85.8, 347.0], [85.9, 347.0], [86.0, 348.0], [86.1, 348.0], [86.2, 349.0], [86.3, 350.0], [86.4, 350.0], [86.5, 351.0], [86.6, 351.0], [86.7, 352.0], [86.8, 353.0], [86.9, 353.0], [87.0, 354.0], [87.1, 355.0], [87.2, 356.0], [87.3, 357.0], [87.4, 358.0], [87.5, 358.0], [87.6, 359.0], [87.7, 360.0], [87.8, 361.0], [87.9, 362.0], [88.0, 363.0], [88.1, 363.0], [88.2, 364.0], [88.3, 365.0], [88.4, 366.0], [88.5, 366.0], [88.6, 367.0], [88.7, 368.0], [88.8, 369.0], [88.9, 370.0], [89.0, 371.0], [89.1, 372.0], [89.2, 373.0], [89.3, 374.0], [89.4, 374.0], [89.5, 375.0], [89.6, 376.0], [89.7, 377.0], [89.8, 377.0], [89.9, 378.0], [90.0, 379.0], [90.1, 380.0], [90.2, 381.0], [90.3, 382.0], [90.4, 382.0], [90.5, 384.0], [90.6, 385.0], [90.7, 386.0], [90.8, 386.0], [90.9, 387.0], [91.0, 388.0], [91.1, 389.0], [91.2, 390.0], [91.3, 391.0], [91.4, 391.0], [91.5, 393.0], [91.6, 394.0], [91.7, 395.0], [91.8, 396.0], [91.9, 397.0], [92.0, 398.0], [92.1, 399.0], [92.2, 401.0], [92.3, 401.0], [92.4, 402.0], [92.5, 403.0], [92.6, 404.0], [92.7, 404.0], [92.8, 405.0], [92.9, 406.0], [93.0, 407.0], [93.1, 408.0], [93.2, 409.0], [93.3, 411.0], [93.4, 412.0], [93.5, 413.0], [93.6, 415.0], [93.7, 416.0], [93.8, 417.0], [93.9, 419.0], [94.0, 421.0], [94.1, 423.0], [94.2, 425.0], [94.3, 426.0], [94.4, 428.0], [94.5, 429.0], [94.6, 431.0], [94.7, 434.0], [94.8, 435.0], [94.9, 437.0], [95.0, 439.0], [95.1, 441.0], [95.2, 443.0], [95.3, 445.0], [95.4, 446.0], [95.5, 448.0], [95.6, 450.0], [95.7, 452.0], [95.8, 454.0], [95.9, 457.0], [96.0, 459.0], [96.1, 461.0], [96.2, 465.0], [96.3, 467.0], [96.4, 470.0], [96.5, 471.0], [96.6, 473.0], [96.7, 474.0], [96.8, 475.0], [96.9, 477.0], [97.0, 478.0], [97.1, 480.0], [97.2, 481.0], [97.3, 483.0], [97.4, 485.0], [97.5, 487.0], [97.6, 489.0], [97.7, 491.0], [97.8, 493.0], [97.9, 496.0], [98.0, 499.0], [98.1, 504.0], [98.2, 507.0], [98.3, 509.0], [98.4, 512.0], [98.5, 515.0], [98.6, 519.0], [98.7, 522.0], [98.8, 526.0], [98.9, 528.0], [99.0, 529.0], [99.1, 533.0], [99.2, 537.0], [99.3, 543.0], [99.4, 549.0], [99.5, 559.0], [99.6, 568.0], [99.7, 585.0], [99.8, 601.0], [99.9, 621.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 9619.0, "series": [{"data": [[0.0, 853.0], [600.0, 47.0], [300.0, 3544.0], [700.0, 4.0], [400.0, 1399.0], [100.0, 7820.0], [200.0, 9619.0], [800.0, 1.0], [500.0, 416.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 463.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 23240.0, "series": [{"data": [[0.0, 23240.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 463.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 42.22812328013201, "minX": 1.79686446E12, "maxY": 50.0, "series": [{"data": [[1.79686446E12, 42.22812328013201], [1.79686458E12, 49.84721336564213], [1.79686452E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686458E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 60.7111111111111, "minX": 1.0, "maxY": 414.0555555555555, "series": [{"data": [[32.0, 147.12195121951217], [33.0, 159.0], [34.0, 205.41463414634146], [35.0, 158.5], [36.0, 174.9090909090909], [37.0, 261.4285714285714], [38.0, 183.95918367346937], [39.0, 188.609756097561], [40.0, 231.35294117647058], [41.0, 369.80769230769226], [42.0, 294.3030303030303], [43.0, 228.39999999999995], [44.0, 235.81081081081084], [45.0, 247.34375000000003], [46.0, 274.7333333333333], [47.0, 376.8823529411764], [48.0, 351.1363636363636], [49.0, 227.05128205128207], [3.0, 176.0], [50.0, 246.4794588056084], [7.0, 410.0], [8.0, 204.4375], [9.0, 82.4193548387097], [10.0, 66.85714285714285], [11.0, 70.67647058823529], [12.0, 60.7111111111111], [13.0, 76.26666666666668], [14.0, 101.22727272727273], [15.0, 94.96666666666668], [16.0, 96.94444444444443], [1.0, 173.0], [17.0, 109.53125], [18.0, 98.0714285714286], [19.0, 90.56521739130436], [20.0, 97.15789473684211], [21.0, 123.57575757575759], [22.0, 110.94736842105266], [23.0, 129.29411764705878], [24.0, 180.79999999999998], [25.0, 267.94444444444446], [26.0, 290.2857142857143], [27.0, 334.7272727272727], [28.0, 414.0555555555555], [29.0, 252.9714285714285], [30.0, 142.51111111111112], [31.0, 136.53488372093022]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.757920938278055, 242.36079821119822]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 10780.866666666667, "minX": 1.79686446E12, "maxY": 56406.2, "series": [{"data": [[1.79686446E12, 16763.666666666668], [1.79686458E12, 36170.96666666667], [1.79686452E12, 56406.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686446E12, 10780.866666666667], [1.79686458E12, 23261.633333333335], [1.79686452E12, 36276.4]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686458E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 229.35760744802974, "minX": 1.79686446E12, "maxY": 259.4980737479364, "series": [{"data": [[1.79686446E12, 259.4980737479364], [1.79686458E12, 229.35760744802974], [1.79686452E12, 245.60590448151845]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686458E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 229.35276112740726, "minX": 1.79686446E12, "maxY": 259.47440836543745, "series": [{"data": [[1.79686446E12, 259.47440836543745], [1.79686458E12, 229.35276112740726], [1.79686452E12, 245.59977101733867]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686458E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686446E12, "maxY": 2.494221243808475, "series": [{"data": [[1.79686446E12, 2.494221243808475], [1.79686458E12, 0.0], [1.79686452E12, 0.759322865554467]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686458E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 24.0, "minX": 1.79686446E12, "maxY": 815.0, "series": [{"data": [[1.79686446E12, 686.0], [1.79686458E12, 486.0], [1.79686452E12, 815.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686446E12, 414.0], [1.79686458E12, 343.0], [1.79686452E12, 389.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686446E12, 547.6500000000001], [1.79686458E12, 448.0], [1.79686452E12, 542.7099999999991]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686446E12, 481.0], [1.79686458E12, 387.0], [1.79686452E12, 467.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686446E12, 24.0], [1.79686458E12, 48.0], [1.79686452E12, 46.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686446E12, 246.0], [1.79686458E12, 211.0], [1.79686452E12, 222.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686458E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 70.0, "minX": 28.0, "maxY": 533.5, "series": [{"data": [[28.0, 174.5], [95.0, 480.0], [102.0, 365.5], [103.0, 471.0], [100.0, 533.5], [104.0, 472.0], [110.0, 303.0], [113.0, 475.0], [120.0, 493.5], [122.0, 423.5], [127.0, 394.5], [132.0, 132.5], [131.0, 147.0], [128.0, 332.0], [142.0, 340.0], [136.0, 287.0], [141.0, 394.0], [140.0, 375.0], [149.0, 325.0], [145.0, 398.0], [151.0, 353.0], [157.0, 70.0], [153.0, 367.0], [154.0, 291.5], [160.0, 284.5], [167.0, 260.0], [172.0, 249.0], [168.0, 304.0], [174.0, 259.0], [173.0, 233.0], [178.0, 258.0], [176.0, 303.0], [181.0, 264.0], [180.0, 256.5], [185.0, 89.0], [186.0, 224.0], [184.0, 239.0], [189.0, 246.0], [190.0, 228.5], [191.0, 240.0], [188.0, 236.0], [198.0, 227.0], [197.0, 240.5], [192.0, 239.0], [207.0, 236.0], [202.0, 245.0], [203.0, 215.0], [206.0, 250.0], [201.0, 251.0], [204.0, 204.0], [212.0, 261.0], [209.0, 228.0], [211.0, 238.0], [214.0, 227.0], [222.0, 215.0], [217.0, 213.0], [216.0, 221.0], [223.0, 210.0], [219.0, 208.0], [218.0, 230.5], [221.0, 221.0], [228.0, 212.0], [226.0, 226.0], [230.0, 180.0], [224.0, 195.0], [232.0, 214.5], [234.0, 194.5], [238.0, 198.0], [237.0, 173.0], [245.0, 208.0], [244.0, 210.0], [240.0, 165.5], [242.0, 199.5], [253.0, 192.0], [252.0, 178.5], [254.0, 196.0], [255.0, 192.0], [250.0, 201.0], [264.0, 189.5], [257.0, 193.0], [263.0, 183.0], [256.0, 157.0], [261.0, 176.0], [260.0, 195.0], [278.0, 176.0], [272.0, 182.0], [289.0, 174.0], [300.0, 148.0], [298.0, 177.0], [310.0, 170.5], [313.0, 146.0], [336.0, 123.0], [372.0, 117.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 372.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 70.0, "minX": 28.0, "maxY": 533.5, "series": [{"data": [[28.0, 174.5], [95.0, 480.0], [102.0, 365.5], [103.0, 471.0], [100.0, 533.5], [104.0, 472.0], [110.0, 303.0], [113.0, 475.0], [120.0, 493.5], [122.0, 423.5], [127.0, 394.5], [132.0, 132.5], [131.0, 147.0], [128.0, 332.0], [142.0, 340.0], [136.0, 287.0], [141.0, 394.0], [140.0, 375.0], [149.0, 325.0], [145.0, 398.0], [151.0, 353.0], [157.0, 70.0], [153.0, 367.0], [154.0, 291.5], [160.0, 284.5], [167.0, 260.0], [172.0, 249.0], [168.0, 304.0], [174.0, 259.0], [173.0, 233.0], [178.0, 258.0], [176.0, 303.0], [181.0, 264.0], [180.0, 256.5], [185.0, 89.0], [186.0, 224.0], [184.0, 239.0], [189.0, 246.0], [190.0, 228.5], [191.0, 240.0], [188.0, 236.0], [198.0, 227.0], [197.0, 240.5], [192.0, 239.0], [207.0, 236.0], [202.0, 245.0], [203.0, 215.0], [206.0, 250.0], [201.0, 251.0], [204.0, 204.0], [212.0, 261.0], [209.0, 228.0], [211.0, 238.0], [214.0, 227.0], [222.0, 215.0], [217.0, 213.0], [216.0, 221.0], [223.0, 210.0], [219.0, 208.0], [218.0, 230.5], [221.0, 221.0], [228.0, 212.0], [226.0, 226.0], [230.0, 180.0], [224.0, 195.0], [232.0, 214.5], [234.0, 194.5], [238.0, 198.0], [237.0, 173.0], [245.0, 208.0], [244.0, 210.0], [240.0, 165.5], [242.0, 199.5], [253.0, 192.0], [252.0, 178.5], [254.0, 196.0], [255.0, 192.0], [250.0, 201.0], [264.0, 189.5], [257.0, 193.0], [263.0, 183.0], [256.0, 157.0], [261.0, 176.0], [260.0, 195.0], [278.0, 176.0], [272.0, 182.0], [289.0, 174.0], [300.0, 148.0], [298.0, 177.0], [310.0, 170.5], [313.0, 146.0], [336.0, 123.0], [372.0, 117.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 372.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 61.4, "minX": 1.79686446E12, "maxY": 203.8, "series": [{"data": [[1.79686446E12, 61.4], [1.79686458E12, 129.85], [1.79686452E12, 203.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686458E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 60.56666666666667, "minX": 1.79686446E12, "maxY": 203.8, "series": [{"data": [[1.79686446E12, 60.56666666666667], [1.79686458E12, 130.68333333333334], [1.79686452E12, 203.8]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686458E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 60.56666666666667, "minX": 1.79686446E12, "maxY": 203.8, "series": [{"data": [[1.79686446E12, 60.56666666666667], [1.79686458E12, 130.68333333333334], [1.79686452E12, 203.8]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686458E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 60.56666666666667, "minX": 1.79686446E12, "maxY": 203.8, "series": [{"data": [[1.79686446E12, 60.56666666666667], [1.79686458E12, 130.68333333333334], [1.79686452E12, 203.8]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686458E12, "title": "Total Transactions Per Second"}},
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

