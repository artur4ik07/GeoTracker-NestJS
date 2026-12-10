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
        data: {"result": {"minY": 17.0, "minX": 0.0, "maxY": 942.0, "series": [{"data": [[0.0, 17.0], [0.1, 46.0], [0.2, 53.0], [0.3, 57.0], [0.4, 59.0], [0.5, 61.0], [0.6, 64.0], [0.7, 66.0], [0.8, 68.0], [0.9, 71.0], [1.0, 73.0], [1.1, 76.0], [1.2, 78.0], [1.3, 81.0], [1.4, 84.0], [1.5, 87.0], [1.6, 90.0], [1.7, 95.0], [1.8, 100.0], [1.9, 104.0], [2.0, 108.0], [2.1, 114.0], [2.2, 118.0], [2.3, 122.0], [2.4, 125.0], [2.5, 126.0], [2.6, 129.0], [2.7, 131.0], [2.8, 135.0], [2.9, 138.0], [3.0, 141.0], [3.1, 145.0], [3.2, 149.0], [3.3, 152.0], [3.4, 153.0], [3.5, 154.0], [3.6, 155.0], [3.7, 157.0], [3.8, 158.0], [3.9, 159.0], [4.0, 160.0], [4.1, 161.0], [4.2, 162.0], [4.3, 163.0], [4.4, 164.0], [4.5, 164.0], [4.6, 165.0], [4.7, 166.0], [4.8, 167.0], [4.9, 168.0], [5.0, 168.0], [5.1, 169.0], [5.2, 170.0], [5.3, 170.0], [5.4, 171.0], [5.5, 171.0], [5.6, 172.0], [5.7, 172.0], [5.8, 173.0], [5.9, 173.0], [6.0, 174.0], [6.1, 174.0], [6.2, 175.0], [6.3, 175.0], [6.4, 176.0], [6.5, 176.0], [6.6, 177.0], [6.7, 177.0], [6.8, 178.0], [6.9, 178.0], [7.0, 179.0], [7.1, 179.0], [7.2, 180.0], [7.3, 180.0], [7.4, 181.0], [7.5, 181.0], [7.6, 182.0], [7.7, 182.0], [7.8, 182.0], [7.9, 183.0], [8.0, 183.0], [8.1, 184.0], [8.2, 184.0], [8.3, 185.0], [8.4, 185.0], [8.5, 186.0], [8.6, 186.0], [8.7, 186.0], [8.8, 187.0], [8.9, 187.0], [9.0, 187.0], [9.1, 187.0], [9.2, 188.0], [9.3, 188.0], [9.4, 188.0], [9.5, 188.0], [9.6, 189.0], [9.7, 189.0], [9.8, 189.0], [9.9, 190.0], [10.0, 190.0], [10.1, 190.0], [10.2, 190.0], [10.3, 191.0], [10.4, 191.0], [10.5, 191.0], [10.6, 191.0], [10.7, 192.0], [10.8, 192.0], [10.9, 192.0], [11.0, 192.0], [11.1, 193.0], [11.2, 193.0], [11.3, 193.0], [11.4, 193.0], [11.5, 193.0], [11.6, 194.0], [11.7, 194.0], [11.8, 194.0], [11.9, 194.0], [12.0, 195.0], [12.1, 195.0], [12.2, 195.0], [12.3, 195.0], [12.4, 196.0], [12.5, 196.0], [12.6, 196.0], [12.7, 196.0], [12.8, 196.0], [12.9, 197.0], [13.0, 197.0], [13.1, 197.0], [13.2, 197.0], [13.3, 197.0], [13.4, 198.0], [13.5, 198.0], [13.6, 198.0], [13.7, 198.0], [13.8, 198.0], [13.9, 199.0], [14.0, 199.0], [14.1, 199.0], [14.2, 199.0], [14.3, 199.0], [14.4, 200.0], [14.5, 200.0], [14.6, 200.0], [14.7, 200.0], [14.8, 200.0], [14.9, 200.0], [15.0, 201.0], [15.1, 201.0], [15.2, 201.0], [15.3, 201.0], [15.4, 202.0], [15.5, 202.0], [15.6, 202.0], [15.7, 202.0], [15.8, 202.0], [15.9, 203.0], [16.0, 203.0], [16.1, 203.0], [16.2, 203.0], [16.3, 204.0], [16.4, 204.0], [16.5, 204.0], [16.6, 204.0], [16.7, 205.0], [16.8, 205.0], [16.9, 205.0], [17.0, 205.0], [17.1, 205.0], [17.2, 206.0], [17.3, 206.0], [17.4, 206.0], [17.5, 206.0], [17.6, 207.0], [17.7, 207.0], [17.8, 207.0], [17.9, 207.0], [18.0, 207.0], [18.1, 208.0], [18.2, 208.0], [18.3, 208.0], [18.4, 208.0], [18.5, 209.0], [18.6, 209.0], [18.7, 209.0], [18.8, 209.0], [18.9, 210.0], [19.0, 210.0], [19.1, 210.0], [19.2, 210.0], [19.3, 210.0], [19.4, 211.0], [19.5, 211.0], [19.6, 211.0], [19.7, 211.0], [19.8, 211.0], [19.9, 211.0], [20.0, 212.0], [20.1, 212.0], [20.2, 212.0], [20.3, 212.0], [20.4, 212.0], [20.5, 212.0], [20.6, 213.0], [20.7, 213.0], [20.8, 213.0], [20.9, 213.0], [21.0, 213.0], [21.1, 213.0], [21.2, 214.0], [21.3, 214.0], [21.4, 214.0], [21.5, 214.0], [21.6, 214.0], [21.7, 214.0], [21.8, 214.0], [21.9, 215.0], [22.0, 215.0], [22.1, 215.0], [22.2, 215.0], [22.3, 215.0], [22.4, 215.0], [22.5, 216.0], [22.6, 216.0], [22.7, 216.0], [22.8, 216.0], [22.9, 216.0], [23.0, 216.0], [23.1, 217.0], [23.2, 217.0], [23.3, 217.0], [23.4, 217.0], [23.5, 217.0], [23.6, 217.0], [23.7, 218.0], [23.8, 218.0], [23.9, 218.0], [24.0, 218.0], [24.1, 218.0], [24.2, 218.0], [24.3, 219.0], [24.4, 219.0], [24.5, 219.0], [24.6, 219.0], [24.7, 219.0], [24.8, 220.0], [24.9, 220.0], [25.0, 220.0], [25.1, 220.0], [25.2, 220.0], [25.3, 220.0], [25.4, 221.0], [25.5, 221.0], [25.6, 221.0], [25.7, 221.0], [25.8, 221.0], [25.9, 221.0], [26.0, 222.0], [26.1, 222.0], [26.2, 222.0], [26.3, 222.0], [26.4, 222.0], [26.5, 222.0], [26.6, 223.0], [26.7, 223.0], [26.8, 223.0], [26.9, 223.0], [27.0, 223.0], [27.1, 223.0], [27.2, 224.0], [27.3, 224.0], [27.4, 224.0], [27.5, 224.0], [27.6, 224.0], [27.7, 224.0], [27.8, 225.0], [27.9, 225.0], [28.0, 225.0], [28.1, 225.0], [28.2, 225.0], [28.3, 226.0], [28.4, 226.0], [28.5, 226.0], [28.6, 226.0], [28.7, 226.0], [28.8, 226.0], [28.9, 227.0], [29.0, 227.0], [29.1, 227.0], [29.2, 227.0], [29.3, 227.0], [29.4, 228.0], [29.5, 228.0], [29.6, 228.0], [29.7, 228.0], [29.8, 228.0], [29.9, 228.0], [30.0, 229.0], [30.1, 229.0], [30.2, 229.0], [30.3, 229.0], [30.4, 229.0], [30.5, 230.0], [30.6, 230.0], [30.7, 230.0], [30.8, 230.0], [30.9, 230.0], [31.0, 230.0], [31.1, 231.0], [31.2, 231.0], [31.3, 231.0], [31.4, 231.0], [31.5, 231.0], [31.6, 231.0], [31.7, 232.0], [31.8, 232.0], [31.9, 232.0], [32.0, 232.0], [32.1, 232.0], [32.2, 233.0], [32.3, 233.0], [32.4, 233.0], [32.5, 233.0], [32.6, 233.0], [32.7, 234.0], [32.8, 234.0], [32.9, 234.0], [33.0, 234.0], [33.1, 234.0], [33.2, 234.0], [33.3, 235.0], [33.4, 235.0], [33.5, 235.0], [33.6, 235.0], [33.7, 235.0], [33.8, 236.0], [33.9, 236.0], [34.0, 236.0], [34.1, 236.0], [34.2, 236.0], [34.3, 236.0], [34.4, 237.0], [34.5, 237.0], [34.6, 237.0], [34.7, 237.0], [34.8, 237.0], [34.9, 238.0], [35.0, 238.0], [35.1, 238.0], [35.2, 238.0], [35.3, 238.0], [35.4, 238.0], [35.5, 239.0], [35.6, 239.0], [35.7, 239.0], [35.8, 239.0], [35.9, 239.0], [36.0, 240.0], [36.1, 240.0], [36.2, 240.0], [36.3, 240.0], [36.4, 240.0], [36.5, 241.0], [36.6, 241.0], [36.7, 241.0], [36.8, 241.0], [36.9, 241.0], [37.0, 241.0], [37.1, 242.0], [37.2, 242.0], [37.3, 242.0], [37.4, 242.0], [37.5, 242.0], [37.6, 243.0], [37.7, 243.0], [37.8, 243.0], [37.9, 243.0], [38.0, 243.0], [38.1, 243.0], [38.2, 244.0], [38.3, 244.0], [38.4, 244.0], [38.5, 244.0], [38.6, 244.0], [38.7, 244.0], [38.8, 245.0], [38.9, 245.0], [39.0, 245.0], [39.1, 245.0], [39.2, 245.0], [39.3, 245.0], [39.4, 245.0], [39.5, 246.0], [39.6, 246.0], [39.7, 246.0], [39.8, 246.0], [39.9, 246.0], [40.0, 246.0], [40.1, 247.0], [40.2, 247.0], [40.3, 247.0], [40.4, 247.0], [40.5, 247.0], [40.6, 248.0], [40.7, 248.0], [40.8, 248.0], [40.9, 248.0], [41.0, 248.0], [41.1, 249.0], [41.2, 249.0], [41.3, 249.0], [41.4, 249.0], [41.5, 249.0], [41.6, 249.0], [41.7, 250.0], [41.8, 250.0], [41.9, 250.0], [42.0, 250.0], [42.1, 250.0], [42.2, 250.0], [42.3, 250.0], [42.4, 251.0], [42.5, 251.0], [42.6, 251.0], [42.7, 251.0], [42.8, 251.0], [42.9, 252.0], [43.0, 252.0], [43.1, 252.0], [43.2, 252.0], [43.3, 252.0], [43.4, 252.0], [43.5, 252.0], [43.6, 253.0], [43.7, 253.0], [43.8, 253.0], [43.9, 253.0], [44.0, 253.0], [44.1, 253.0], [44.2, 254.0], [44.3, 254.0], [44.4, 254.0], [44.5, 254.0], [44.6, 254.0], [44.7, 254.0], [44.8, 254.0], [44.9, 255.0], [45.0, 255.0], [45.1, 255.0], [45.2, 255.0], [45.3, 255.0], [45.4, 255.0], [45.5, 256.0], [45.6, 256.0], [45.7, 256.0], [45.8, 256.0], [45.9, 256.0], [46.0, 256.0], [46.1, 257.0], [46.2, 257.0], [46.3, 257.0], [46.4, 257.0], [46.5, 257.0], [46.6, 258.0], [46.7, 258.0], [46.8, 258.0], [46.9, 258.0], [47.0, 258.0], [47.1, 259.0], [47.2, 259.0], [47.3, 259.0], [47.4, 259.0], [47.5, 259.0], [47.6, 260.0], [47.7, 260.0], [47.8, 260.0], [47.9, 260.0], [48.0, 260.0], [48.1, 261.0], [48.2, 261.0], [48.3, 261.0], [48.4, 261.0], [48.5, 261.0], [48.6, 262.0], [48.7, 262.0], [48.8, 262.0], [48.9, 262.0], [49.0, 263.0], [49.1, 263.0], [49.2, 263.0], [49.3, 263.0], [49.4, 264.0], [49.5, 264.0], [49.6, 264.0], [49.7, 264.0], [49.8, 264.0], [49.9, 264.0], [50.0, 265.0], [50.1, 265.0], [50.2, 265.0], [50.3, 265.0], [50.4, 266.0], [50.5, 266.0], [50.6, 266.0], [50.7, 266.0], [50.8, 267.0], [50.9, 267.0], [51.0, 267.0], [51.1, 268.0], [51.2, 268.0], [51.3, 268.0], [51.4, 269.0], [51.5, 269.0], [51.6, 269.0], [51.7, 269.0], [51.8, 270.0], [51.9, 270.0], [52.0, 270.0], [52.1, 271.0], [52.2, 271.0], [52.3, 271.0], [52.4, 271.0], [52.5, 272.0], [52.6, 272.0], [52.7, 272.0], [52.8, 272.0], [52.9, 273.0], [53.0, 273.0], [53.1, 273.0], [53.2, 274.0], [53.3, 274.0], [53.4, 274.0], [53.5, 274.0], [53.6, 275.0], [53.7, 275.0], [53.8, 275.0], [53.9, 276.0], [54.0, 276.0], [54.1, 276.0], [54.2, 276.0], [54.3, 277.0], [54.4, 277.0], [54.5, 277.0], [54.6, 277.0], [54.7, 278.0], [54.8, 278.0], [54.9, 278.0], [55.0, 278.0], [55.1, 279.0], [55.2, 279.0], [55.3, 279.0], [55.4, 279.0], [55.5, 280.0], [55.6, 280.0], [55.7, 280.0], [55.8, 280.0], [55.9, 281.0], [56.0, 281.0], [56.1, 282.0], [56.2, 282.0], [56.3, 282.0], [56.4, 282.0], [56.5, 283.0], [56.6, 283.0], [56.7, 283.0], [56.8, 284.0], [56.9, 284.0], [57.0, 284.0], [57.1, 285.0], [57.2, 285.0], [57.3, 286.0], [57.4, 286.0], [57.5, 286.0], [57.6, 287.0], [57.7, 287.0], [57.8, 287.0], [57.9, 287.0], [58.0, 288.0], [58.1, 288.0], [58.2, 289.0], [58.3, 289.0], [58.4, 289.0], [58.5, 290.0], [58.6, 290.0], [58.7, 290.0], [58.8, 291.0], [58.9, 291.0], [59.0, 291.0], [59.1, 291.0], [59.2, 292.0], [59.3, 292.0], [59.4, 292.0], [59.5, 293.0], [59.6, 293.0], [59.7, 293.0], [59.8, 294.0], [59.9, 294.0], [60.0, 294.0], [60.1, 294.0], [60.2, 295.0], [60.3, 295.0], [60.4, 295.0], [60.5, 296.0], [60.6, 296.0], [60.7, 296.0], [60.8, 297.0], [60.9, 297.0], [61.0, 297.0], [61.1, 298.0], [61.2, 298.0], [61.3, 299.0], [61.4, 299.0], [61.5, 299.0], [61.6, 300.0], [61.7, 300.0], [61.8, 301.0], [61.9, 301.0], [62.0, 301.0], [62.1, 302.0], [62.2, 302.0], [62.3, 303.0], [62.4, 303.0], [62.5, 304.0], [62.6, 304.0], [62.7, 304.0], [62.8, 305.0], [62.9, 305.0], [63.0, 305.0], [63.1, 306.0], [63.2, 306.0], [63.3, 307.0], [63.4, 307.0], [63.5, 308.0], [63.6, 308.0], [63.7, 309.0], [63.8, 309.0], [63.9, 309.0], [64.0, 310.0], [64.1, 310.0], [64.2, 310.0], [64.3, 311.0], [64.4, 311.0], [64.5, 312.0], [64.6, 312.0], [64.7, 312.0], [64.8, 313.0], [64.9, 313.0], [65.0, 313.0], [65.1, 314.0], [65.2, 314.0], [65.3, 315.0], [65.4, 315.0], [65.5, 316.0], [65.6, 316.0], [65.7, 317.0], [65.8, 317.0], [65.9, 317.0], [66.0, 318.0], [66.1, 318.0], [66.2, 319.0], [66.3, 319.0], [66.4, 319.0], [66.5, 320.0], [66.6, 320.0], [66.7, 321.0], [66.8, 321.0], [66.9, 322.0], [67.0, 322.0], [67.1, 323.0], [67.2, 323.0], [67.3, 323.0], [67.4, 324.0], [67.5, 325.0], [67.6, 325.0], [67.7, 326.0], [67.8, 326.0], [67.9, 327.0], [68.0, 327.0], [68.1, 328.0], [68.2, 328.0], [68.3, 328.0], [68.4, 329.0], [68.5, 330.0], [68.6, 330.0], [68.7, 331.0], [68.8, 331.0], [68.9, 331.0], [69.0, 332.0], [69.1, 332.0], [69.2, 333.0], [69.3, 333.0], [69.4, 334.0], [69.5, 335.0], [69.6, 335.0], [69.7, 335.0], [69.8, 336.0], [69.9, 336.0], [70.0, 337.0], [70.1, 337.0], [70.2, 338.0], [70.3, 338.0], [70.4, 339.0], [70.5, 339.0], [70.6, 340.0], [70.7, 340.0], [70.8, 340.0], [70.9, 341.0], [71.0, 341.0], [71.1, 342.0], [71.2, 342.0], [71.3, 343.0], [71.4, 343.0], [71.5, 343.0], [71.6, 344.0], [71.7, 344.0], [71.8, 345.0], [71.9, 345.0], [72.0, 346.0], [72.1, 346.0], [72.2, 346.0], [72.3, 347.0], [72.4, 347.0], [72.5, 348.0], [72.6, 349.0], [72.7, 349.0], [72.8, 350.0], [72.9, 350.0], [73.0, 351.0], [73.1, 351.0], [73.2, 352.0], [73.3, 352.0], [73.4, 353.0], [73.5, 354.0], [73.6, 354.0], [73.7, 355.0], [73.8, 355.0], [73.9, 356.0], [74.0, 356.0], [74.1, 357.0], [74.2, 358.0], [74.3, 358.0], [74.4, 359.0], [74.5, 360.0], [74.6, 360.0], [74.7, 361.0], [74.8, 361.0], [74.9, 362.0], [75.0, 363.0], [75.1, 363.0], [75.2, 364.0], [75.3, 365.0], [75.4, 365.0], [75.5, 366.0], [75.6, 366.0], [75.7, 367.0], [75.8, 368.0], [75.9, 368.0], [76.0, 369.0], [76.1, 370.0], [76.2, 370.0], [76.3, 371.0], [76.4, 371.0], [76.5, 372.0], [76.6, 373.0], [76.7, 373.0], [76.8, 374.0], [76.9, 375.0], [77.0, 375.0], [77.1, 376.0], [77.2, 377.0], [77.3, 377.0], [77.4, 378.0], [77.5, 378.0], [77.6, 379.0], [77.7, 380.0], [77.8, 380.0], [77.9, 381.0], [78.0, 381.0], [78.1, 382.0], [78.2, 383.0], [78.3, 383.0], [78.4, 384.0], [78.5, 385.0], [78.6, 385.0], [78.7, 386.0], [78.8, 387.0], [78.9, 387.0], [79.0, 388.0], [79.1, 388.0], [79.2, 389.0], [79.3, 389.0], [79.4, 390.0], [79.5, 390.0], [79.6, 391.0], [79.7, 391.0], [79.8, 392.0], [79.9, 393.0], [80.0, 393.0], [80.1, 394.0], [80.2, 395.0], [80.3, 395.0], [80.4, 395.0], [80.5, 396.0], [80.6, 396.0], [80.7, 397.0], [80.8, 398.0], [80.9, 399.0], [81.0, 399.0], [81.1, 400.0], [81.2, 400.0], [81.3, 401.0], [81.4, 401.0], [81.5, 402.0], [81.6, 402.0], [81.7, 403.0], [81.8, 404.0], [81.9, 404.0], [82.0, 405.0], [82.1, 405.0], [82.2, 406.0], [82.3, 407.0], [82.4, 407.0], [82.5, 408.0], [82.6, 408.0], [82.7, 409.0], [82.8, 410.0], [82.9, 410.0], [83.0, 411.0], [83.1, 412.0], [83.2, 413.0], [83.3, 413.0], [83.4, 414.0], [83.5, 415.0], [83.6, 415.0], [83.7, 416.0], [83.8, 417.0], [83.9, 418.0], [84.0, 418.0], [84.1, 419.0], [84.2, 420.0], [84.3, 420.0], [84.4, 421.0], [84.5, 421.0], [84.6, 422.0], [84.7, 423.0], [84.8, 423.0], [84.9, 424.0], [85.0, 425.0], [85.1, 426.0], [85.2, 426.0], [85.3, 427.0], [85.4, 428.0], [85.5, 429.0], [85.6, 429.0], [85.7, 430.0], [85.8, 430.0], [85.9, 431.0], [86.0, 432.0], [86.1, 432.0], [86.2, 433.0], [86.3, 434.0], [86.4, 434.0], [86.5, 435.0], [86.6, 436.0], [86.7, 436.0], [86.8, 437.0], [86.9, 437.0], [87.0, 438.0], [87.1, 439.0], [87.2, 439.0], [87.3, 440.0], [87.4, 440.0], [87.5, 441.0], [87.6, 441.0], [87.7, 442.0], [87.8, 442.0], [87.9, 443.0], [88.0, 443.0], [88.1, 444.0], [88.2, 444.0], [88.3, 445.0], [88.4, 446.0], [88.5, 447.0], [88.6, 447.0], [88.7, 448.0], [88.8, 449.0], [88.9, 450.0], [89.0, 451.0], [89.1, 452.0], [89.2, 453.0], [89.3, 454.0], [89.4, 456.0], [89.5, 457.0], [89.6, 458.0], [89.7, 460.0], [89.8, 461.0], [89.9, 462.0], [90.0, 463.0], [90.1, 464.0], [90.2, 465.0], [90.3, 466.0], [90.4, 468.0], [90.5, 469.0], [90.6, 470.0], [90.7, 472.0], [90.8, 473.0], [90.9, 474.0], [91.0, 475.0], [91.1, 476.0], [91.2, 478.0], [91.3, 479.0], [91.4, 480.0], [91.5, 482.0], [91.6, 483.0], [91.7, 484.0], [91.8, 486.0], [91.9, 487.0], [92.0, 489.0], [92.1, 490.0], [92.2, 491.0], [92.3, 492.0], [92.4, 494.0], [92.5, 496.0], [92.6, 497.0], [92.7, 498.0], [92.8, 499.0], [92.9, 501.0], [93.0, 503.0], [93.1, 504.0], [93.2, 505.0], [93.3, 507.0], [93.4, 509.0], [93.5, 511.0], [93.6, 513.0], [93.7, 514.0], [93.8, 516.0], [93.9, 517.0], [94.0, 519.0], [94.1, 520.0], [94.2, 522.0], [94.3, 523.0], [94.4, 524.0], [94.5, 526.0], [94.6, 527.0], [94.7, 529.0], [94.8, 530.0], [94.9, 531.0], [95.0, 532.0], [95.1, 533.0], [95.2, 535.0], [95.3, 535.0], [95.4, 536.0], [95.5, 537.0], [95.6, 538.0], [95.7, 539.0], [95.8, 541.0], [95.9, 541.0], [96.0, 542.0], [96.1, 544.0], [96.2, 545.0], [96.3, 546.0], [96.4, 548.0], [96.5, 549.0], [96.6, 550.0], [96.7, 552.0], [96.8, 554.0], [96.9, 555.0], [97.0, 557.0], [97.1, 558.0], [97.2, 560.0], [97.3, 562.0], [97.4, 566.0], [97.5, 568.0], [97.6, 571.0], [97.7, 573.0], [97.8, 576.0], [97.9, 578.0], [98.0, 580.0], [98.1, 582.0], [98.2, 584.0], [98.3, 587.0], [98.4, 589.0], [98.5, 592.0], [98.6, 595.0], [98.7, 598.0], [98.8, 602.0], [98.9, 605.0], [99.0, 608.0], [99.1, 611.0], [99.2, 614.0], [99.3, 619.0], [99.4, 622.0], [99.5, 628.0], [99.6, 637.0], [99.7, 647.0], [99.8, 649.0], [99.9, 658.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 9086.0, "series": [{"data": [[0.0, 346.0], [600.0, 241.0], [300.0, 3773.0], [700.0, 2.0], [200.0, 9086.0], [100.0, 2424.0], [400.0, 2258.0], [900.0, 1.0], [500.0, 1141.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1371.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 17901.0, "series": [{"data": [[0.0, 17901.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1371.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.978546608249076, "minX": 1.796859E12, "maxY": 50.0, "series": [{"data": [[1.79685912E12, 49.550478997789234], [1.796859E12, 45.978546608249076], [1.79685906E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685912E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 65.27586206896551, "minX": 1.0, "maxY": 440.4761904761905, "series": [{"data": [[32.0, 168.4736842105264], [33.0, 219.84615384615387], [34.0, 252.67741935483872], [35.0, 173.52272727272725], [36.0, 176.72093023255815], [37.0, 177.54054054054055], [38.0, 189.17777777777778], [39.0, 202.77777777777783], [40.0, 324.12499999999994], [41.0, 301.82352941176475], [42.0, 226.42857142857142], [43.0, 229.28571428571428], [44.0, 253.2272727272727], [45.0, 211.31578947368422], [46.0, 287.5454545454546], [47.0, 383.77777777777777], [48.0, 342.625], [49.0, 440.4761904761905], [50.0, 306.6043790740448], [4.0, 263.6666666666667], [5.0, 276.0], [6.0, 273.0], [7.0, 269.0], [8.0, 420.5000000000001], [9.0, 65.27586206896551], [10.0, 104.66666666666669], [11.0, 78.22580645161293], [12.0, 73.00000000000001], [13.0, 116.0], [14.0, 126.88461538461542], [15.0, 86.69444444444444], [16.0, 92.35294117647058], [1.0, 305.0], [17.0, 92.62857142857142], [18.0, 88.39024390243904], [19.0, 137.00000000000003], [20.0, 216.73684210526315], [21.0, 232.77777777777777], [22.0, 163.3611111111111], [23.0, 176.62962962962962], [24.0, 130.27500000000003], [25.0, 152.09090909090907], [26.0, 191.63636363636365], [27.0, 253.08695652173915], [28.0, 185.3589743589743], [29.0, 136.00000000000003], [30.0, 136.04444444444445], [31.0, 154.28947368421055]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.55552096305511, 298.12385844748985]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 8051.533333333334, "minX": 1.796859E12, "maxY": 45847.05, "series": [{"data": [[1.79685912E12, 12520.016666666666], [1.796859E12, 30533.416666666668], [1.79685906E12, 45847.05]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685912E12, 8051.533333333334], [1.796859E12, 19636.366666666665], [1.79685906E12, 29485.7]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685912E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 291.68650853603356, "minX": 1.796859E12, "maxY": 302.96462785556304, "series": [{"data": [[1.79685912E12, 302.96462785556304], [1.796859E12, 291.68650853603356], [1.79685906E12, 301.0890431632957]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685912E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 291.66414866293997, "minX": 1.796859E12, "maxY": 302.9576271186445, "series": [{"data": [[1.79685912E12, 302.9576271186445], [1.796859E12, 291.66414866293997], [1.79685906E12, 301.0823020424579]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685912E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.796859E12, "maxY": 1.3450672306995057, "series": [{"data": [[1.79685912E12, 0.0], [1.796859E12, 1.3450672306995057], [1.79685906E12, 0.7986718985813461]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685912E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 17.0, "minX": 1.796859E12, "maxY": 942.0, "series": [{"data": [[1.79685912E12, 664.0], [1.796859E12, 942.0], [1.79685906E12, 667.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685912E12, 488.0], [1.796859E12, 449.0], [1.79685906E12, 465.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685912E12, 571.0], [1.796859E12, 620.8000000000002], [1.79685906E12, 609.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685912E12, 541.0], [1.796859E12, 517.0], [1.79685906E12, 537.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685912E12, 154.0], [1.796859E12, 17.0], [1.79685906E12, 51.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685912E12, 262.5], [1.796859E12, 263.0], [1.79685906E12, 268.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685912E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 50.0, "minX": 41.0, "maxY": 602.0, "series": [{"data": [[41.0, 50.0], [71.0, 323.0], [87.0, 461.0], [86.0, 602.0], [89.0, 546.0], [90.0, 579.0], [106.0, 459.5], [105.0, 453.0], [111.0, 492.0], [109.0, 416.0], [115.0, 330.0], [116.0, 448.0], [123.0, 452.0], [122.0, 361.5], [121.0, 404.0], [126.0, 296.0], [124.0, 434.0], [128.0, 366.5], [131.0, 376.0], [132.0, 282.0], [136.0, 206.5], [141.0, 230.0], [139.0, 319.5], [138.0, 337.5], [137.0, 367.0], [142.0, 281.5], [151.0, 386.0], [146.0, 349.5], [148.0, 273.0], [149.0, 330.5], [147.0, 408.0], [155.0, 246.0], [159.0, 226.5], [152.0, 315.0], [158.0, 297.0], [164.0, 261.0], [165.0, 273.5], [166.0, 276.5], [160.0, 265.5], [172.0, 160.0], [170.0, 268.0], [173.0, 253.0], [175.0, 292.0], [171.0, 258.5], [169.0, 288.0], [183.0, 263.0], [180.0, 268.0], [176.0, 238.5], [182.0, 249.0], [179.0, 250.0], [177.0, 210.0], [185.0, 172.0], [184.0, 271.5], [186.0, 236.5], [190.0, 268.0], [191.0, 231.0], [189.0, 223.0], [188.0, 217.0], [196.0, 248.0], [198.0, 211.5], [197.0, 217.0], [199.0, 225.0], [202.0, 219.0], [205.0, 220.0], [201.0, 245.0], [211.0, 246.0], [210.0, 220.0], [218.0, 218.5], [216.0, 194.0], [222.0, 221.0], [217.0, 216.0], [233.0, 197.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 233.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 49.0, "minX": 41.0, "maxY": 602.0, "series": [{"data": [[41.0, 49.0], [71.0, 323.0], [87.0, 461.0], [86.0, 602.0], [89.0, 546.0], [90.0, 579.0], [106.0, 459.5], [105.0, 453.0], [111.0, 492.0], [109.0, 416.0], [115.0, 330.0], [116.0, 448.0], [123.0, 452.0], [122.0, 361.5], [121.0, 404.0], [126.0, 296.0], [124.0, 434.0], [128.0, 366.5], [131.0, 376.0], [132.0, 282.0], [136.0, 206.5], [141.0, 230.0], [139.0, 319.5], [138.0, 337.5], [137.0, 367.0], [142.0, 281.5], [151.0, 386.0], [146.0, 349.5], [148.0, 273.0], [149.0, 330.5], [147.0, 408.0], [155.0, 246.0], [159.0, 226.5], [152.0, 314.5], [158.0, 297.0], [164.0, 261.0], [165.0, 273.5], [166.0, 276.5], [160.0, 265.5], [172.0, 160.0], [170.0, 268.0], [173.0, 253.0], [175.0, 292.0], [171.0, 258.5], [169.0, 288.0], [183.0, 263.0], [180.0, 268.0], [176.0, 238.0], [182.0, 249.0], [179.0, 250.0], [177.0, 210.0], [185.0, 172.0], [184.0, 271.5], [186.0, 236.5], [190.0, 268.0], [191.0, 231.0], [189.0, 223.0], [188.0, 217.0], [196.0, 248.0], [198.0, 211.5], [197.0, 217.0], [199.0, 225.0], [202.0, 219.0], [205.0, 220.0], [201.0, 245.0], [211.0, 246.0], [210.0, 220.0], [218.0, 218.5], [216.0, 194.0], [222.0, 221.0], [217.0, 216.0], [233.0, 197.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 233.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 44.4, "minX": 1.796859E12, "maxY": 165.65, "series": [{"data": [[1.79685912E12, 44.4], [1.796859E12, 111.15], [1.79685906E12, 165.65]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685912E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 45.233333333333334, "minX": 1.796859E12, "maxY": 165.65, "series": [{"data": [[1.79685912E12, 45.233333333333334], [1.796859E12, 110.31666666666666], [1.79685906E12, 165.65]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685912E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 45.233333333333334, "minX": 1.796859E12, "maxY": 165.65, "series": [{"data": [[1.79685912E12, 45.233333333333334], [1.796859E12, 110.31666666666666], [1.79685906E12, 165.65]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685912E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 45.233333333333334, "minX": 1.796859E12, "maxY": 165.65, "series": [{"data": [[1.79685912E12, 45.233333333333334], [1.796859E12, 110.31666666666666], [1.79685906E12, 165.65]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685912E12, "title": "Total Transactions Per Second"}},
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

