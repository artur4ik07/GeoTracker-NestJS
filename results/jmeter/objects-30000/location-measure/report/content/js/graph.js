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
        data: {"result": {"minY": 32.0, "minX": 0.0, "maxY": 2681.0, "series": [{"data": [[0.0, 32.0], [0.1, 47.0], [0.2, 53.0], [0.3, 61.0], [0.4, 67.0], [0.5, 71.0], [0.6, 74.0], [0.7, 79.0], [0.8, 83.0], [0.9, 87.0], [1.0, 89.0], [1.1, 92.0], [1.2, 95.0], [1.3, 100.0], [1.4, 105.0], [1.5, 109.0], [1.6, 113.0], [1.7, 119.0], [1.8, 123.0], [1.9, 129.0], [2.0, 134.0], [2.1, 139.0], [2.2, 145.0], [2.3, 151.0], [2.4, 154.0], [2.5, 158.0], [2.6, 160.0], [2.7, 162.0], [2.8, 164.0], [2.9, 165.0], [3.0, 167.0], [3.1, 168.0], [3.2, 169.0], [3.3, 170.0], [3.4, 171.0], [3.5, 171.0], [3.6, 173.0], [3.7, 174.0], [3.8, 175.0], [3.9, 175.0], [4.0, 177.0], [4.1, 178.0], [4.2, 178.0], [4.3, 179.0], [4.4, 179.0], [4.5, 180.0], [4.6, 180.0], [4.7, 181.0], [4.8, 182.0], [4.9, 182.0], [5.0, 183.0], [5.1, 183.0], [5.2, 184.0], [5.3, 184.0], [5.4, 185.0], [5.5, 185.0], [5.6, 185.0], [5.7, 186.0], [5.8, 186.0], [5.9, 187.0], [6.0, 187.0], [6.1, 187.0], [6.2, 188.0], [6.3, 188.0], [6.4, 189.0], [6.5, 189.0], [6.6, 189.0], [6.7, 190.0], [6.8, 190.0], [6.9, 190.0], [7.0, 191.0], [7.1, 191.0], [7.2, 192.0], [7.3, 192.0], [7.4, 192.0], [7.5, 192.0], [7.6, 193.0], [7.7, 193.0], [7.8, 193.0], [7.9, 194.0], [8.0, 194.0], [8.1, 194.0], [8.2, 195.0], [8.3, 195.0], [8.4, 195.0], [8.5, 196.0], [8.6, 196.0], [8.7, 196.0], [8.8, 197.0], [8.9, 197.0], [9.0, 197.0], [9.1, 198.0], [9.2, 198.0], [9.3, 198.0], [9.4, 198.0], [9.5, 199.0], [9.6, 199.0], [9.7, 199.0], [9.8, 200.0], [9.9, 200.0], [10.0, 200.0], [10.1, 200.0], [10.2, 201.0], [10.3, 201.0], [10.4, 201.0], [10.5, 202.0], [10.6, 202.0], [10.7, 202.0], [10.8, 202.0], [10.9, 203.0], [11.0, 203.0], [11.1, 203.0], [11.2, 203.0], [11.3, 204.0], [11.4, 204.0], [11.5, 204.0], [11.6, 204.0], [11.7, 205.0], [11.8, 205.0], [11.9, 205.0], [12.0, 205.0], [12.1, 206.0], [12.2, 206.0], [12.3, 206.0], [12.4, 206.0], [12.5, 206.0], [12.6, 207.0], [12.7, 207.0], [12.8, 207.0], [12.9, 207.0], [13.0, 208.0], [13.1, 208.0], [13.2, 208.0], [13.3, 208.0], [13.4, 208.0], [13.5, 209.0], [13.6, 209.0], [13.7, 209.0], [13.8, 209.0], [13.9, 209.0], [14.0, 210.0], [14.1, 210.0], [14.2, 211.0], [14.3, 211.0], [14.4, 211.0], [14.5, 211.0], [14.6, 211.0], [14.7, 212.0], [14.8, 212.0], [14.9, 212.0], [15.0, 212.0], [15.1, 213.0], [15.2, 213.0], [15.3, 213.0], [15.4, 213.0], [15.5, 214.0], [15.6, 214.0], [15.7, 214.0], [15.8, 215.0], [15.9, 215.0], [16.0, 215.0], [16.1, 215.0], [16.2, 216.0], [16.3, 216.0], [16.4, 216.0], [16.5, 217.0], [16.6, 217.0], [16.7, 217.0], [16.8, 218.0], [16.9, 218.0], [17.0, 218.0], [17.1, 219.0], [17.2, 219.0], [17.3, 219.0], [17.4, 219.0], [17.5, 220.0], [17.6, 220.0], [17.7, 220.0], [17.8, 220.0], [17.9, 221.0], [18.0, 221.0], [18.1, 221.0], [18.2, 222.0], [18.3, 222.0], [18.4, 222.0], [18.5, 222.0], [18.6, 223.0], [18.7, 223.0], [18.8, 223.0], [18.9, 223.0], [19.0, 224.0], [19.1, 224.0], [19.2, 224.0], [19.3, 224.0], [19.4, 224.0], [19.5, 225.0], [19.6, 225.0], [19.7, 225.0], [19.8, 225.0], [19.9, 225.0], [20.0, 226.0], [20.1, 226.0], [20.2, 226.0], [20.3, 226.0], [20.4, 226.0], [20.5, 227.0], [20.6, 227.0], [20.7, 227.0], [20.8, 227.0], [20.9, 227.0], [21.0, 228.0], [21.1, 228.0], [21.2, 228.0], [21.3, 228.0], [21.4, 228.0], [21.5, 229.0], [21.6, 229.0], [21.7, 229.0], [21.8, 229.0], [21.9, 229.0], [22.0, 230.0], [22.1, 230.0], [22.2, 230.0], [22.3, 230.0], [22.4, 231.0], [22.5, 231.0], [22.6, 231.0], [22.7, 231.0], [22.8, 231.0], [22.9, 232.0], [23.0, 232.0], [23.1, 232.0], [23.2, 232.0], [23.3, 232.0], [23.4, 233.0], [23.5, 233.0], [23.6, 233.0], [23.7, 233.0], [23.8, 234.0], [23.9, 234.0], [24.0, 234.0], [24.1, 234.0], [24.2, 235.0], [24.3, 235.0], [24.4, 235.0], [24.5, 235.0], [24.6, 235.0], [24.7, 236.0], [24.8, 236.0], [24.9, 236.0], [25.0, 236.0], [25.1, 237.0], [25.2, 237.0], [25.3, 237.0], [25.4, 237.0], [25.5, 238.0], [25.6, 238.0], [25.7, 238.0], [25.8, 238.0], [25.9, 238.0], [26.0, 239.0], [26.1, 239.0], [26.2, 239.0], [26.3, 239.0], [26.4, 239.0], [26.5, 240.0], [26.6, 240.0], [26.7, 240.0], [26.8, 240.0], [26.9, 241.0], [27.0, 241.0], [27.1, 241.0], [27.2, 241.0], [27.3, 241.0], [27.4, 242.0], [27.5, 242.0], [27.6, 242.0], [27.7, 242.0], [27.8, 243.0], [27.9, 243.0], [28.0, 243.0], [28.1, 243.0], [28.2, 243.0], [28.3, 244.0], [28.4, 244.0], [28.5, 244.0], [28.6, 244.0], [28.7, 245.0], [28.8, 245.0], [28.9, 245.0], [29.0, 245.0], [29.1, 246.0], [29.2, 246.0], [29.3, 246.0], [29.4, 246.0], [29.5, 247.0], [29.6, 247.0], [29.7, 247.0], [29.8, 247.0], [29.9, 248.0], [30.0, 248.0], [30.1, 248.0], [30.2, 248.0], [30.3, 248.0], [30.4, 249.0], [30.5, 249.0], [30.6, 249.0], [30.7, 249.0], [30.8, 249.0], [30.9, 249.0], [31.0, 250.0], [31.1, 250.0], [31.2, 250.0], [31.3, 250.0], [31.4, 250.0], [31.5, 251.0], [31.6, 251.0], [31.7, 251.0], [31.8, 251.0], [31.9, 251.0], [32.0, 251.0], [32.1, 252.0], [32.2, 252.0], [32.3, 252.0], [32.4, 252.0], [32.5, 252.0], [32.6, 252.0], [32.7, 253.0], [32.8, 253.0], [32.9, 253.0], [33.0, 253.0], [33.1, 253.0], [33.2, 254.0], [33.3, 254.0], [33.4, 254.0], [33.5, 254.0], [33.6, 254.0], [33.7, 255.0], [33.8, 255.0], [33.9, 255.0], [34.0, 255.0], [34.1, 255.0], [34.2, 256.0], [34.3, 256.0], [34.4, 256.0], [34.5, 256.0], [34.6, 256.0], [34.7, 257.0], [34.8, 257.0], [34.9, 257.0], [35.0, 257.0], [35.1, 257.0], [35.2, 258.0], [35.3, 258.0], [35.4, 258.0], [35.5, 258.0], [35.6, 258.0], [35.7, 259.0], [35.8, 259.0], [35.9, 259.0], [36.0, 259.0], [36.1, 259.0], [36.2, 260.0], [36.3, 260.0], [36.4, 260.0], [36.5, 260.0], [36.6, 260.0], [36.7, 261.0], [36.8, 261.0], [36.9, 261.0], [37.0, 261.0], [37.1, 261.0], [37.2, 261.0], [37.3, 262.0], [37.4, 262.0], [37.5, 262.0], [37.6, 262.0], [37.7, 262.0], [37.8, 263.0], [37.9, 263.0], [38.0, 263.0], [38.1, 263.0], [38.2, 263.0], [38.3, 263.0], [38.4, 264.0], [38.5, 264.0], [38.6, 264.0], [38.7, 264.0], [38.8, 264.0], [38.9, 265.0], [39.0, 265.0], [39.1, 265.0], [39.2, 265.0], [39.3, 266.0], [39.4, 266.0], [39.5, 266.0], [39.6, 266.0], [39.7, 266.0], [39.8, 267.0], [39.9, 267.0], [40.0, 267.0], [40.1, 267.0], [40.2, 268.0], [40.3, 268.0], [40.4, 268.0], [40.5, 268.0], [40.6, 268.0], [40.7, 269.0], [40.8, 269.0], [40.9, 269.0], [41.0, 269.0], [41.1, 269.0], [41.2, 270.0], [41.3, 270.0], [41.4, 270.0], [41.5, 270.0], [41.6, 271.0], [41.7, 271.0], [41.8, 271.0], [41.9, 271.0], [42.0, 272.0], [42.1, 272.0], [42.2, 272.0], [42.3, 272.0], [42.4, 272.0], [42.5, 273.0], [42.6, 273.0], [42.7, 273.0], [42.8, 273.0], [42.9, 273.0], [43.0, 274.0], [43.1, 274.0], [43.2, 274.0], [43.3, 274.0], [43.4, 274.0], [43.5, 275.0], [43.6, 275.0], [43.7, 275.0], [43.8, 275.0], [43.9, 276.0], [44.0, 276.0], [44.1, 276.0], [44.2, 276.0], [44.3, 277.0], [44.4, 277.0], [44.5, 277.0], [44.6, 277.0], [44.7, 278.0], [44.8, 278.0], [44.9, 278.0], [45.0, 278.0], [45.1, 278.0], [45.2, 279.0], [45.3, 279.0], [45.4, 279.0], [45.5, 279.0], [45.6, 280.0], [45.7, 280.0], [45.8, 280.0], [45.9, 280.0], [46.0, 280.0], [46.1, 281.0], [46.2, 281.0], [46.3, 281.0], [46.4, 281.0], [46.5, 282.0], [46.6, 282.0], [46.7, 282.0], [46.8, 282.0], [46.9, 282.0], [47.0, 283.0], [47.1, 283.0], [47.2, 283.0], [47.3, 283.0], [47.4, 284.0], [47.5, 284.0], [47.6, 284.0], [47.7, 284.0], [47.8, 284.0], [47.9, 285.0], [48.0, 285.0], [48.1, 285.0], [48.2, 285.0], [48.3, 286.0], [48.4, 286.0], [48.5, 286.0], [48.6, 286.0], [48.7, 287.0], [48.8, 287.0], [48.9, 287.0], [49.0, 287.0], [49.1, 288.0], [49.2, 288.0], [49.3, 288.0], [49.4, 288.0], [49.5, 289.0], [49.6, 289.0], [49.7, 289.0], [49.8, 290.0], [49.9, 290.0], [50.0, 290.0], [50.1, 290.0], [50.2, 291.0], [50.3, 291.0], [50.4, 291.0], [50.5, 291.0], [50.6, 292.0], [50.7, 292.0], [50.8, 292.0], [50.9, 292.0], [51.0, 292.0], [51.1, 293.0], [51.2, 293.0], [51.3, 293.0], [51.4, 294.0], [51.5, 294.0], [51.6, 294.0], [51.7, 294.0], [51.8, 295.0], [51.9, 295.0], [52.0, 295.0], [52.1, 296.0], [52.2, 296.0], [52.3, 296.0], [52.4, 297.0], [52.5, 297.0], [52.6, 297.0], [52.7, 298.0], [52.8, 298.0], [52.9, 298.0], [53.0, 299.0], [53.1, 299.0], [53.2, 299.0], [53.3, 299.0], [53.4, 300.0], [53.5, 300.0], [53.6, 300.0], [53.7, 301.0], [53.8, 301.0], [53.9, 301.0], [54.0, 302.0], [54.1, 302.0], [54.2, 302.0], [54.3, 303.0], [54.4, 303.0], [54.5, 303.0], [54.6, 304.0], [54.7, 304.0], [54.8, 304.0], [54.9, 304.0], [55.0, 305.0], [55.1, 305.0], [55.2, 305.0], [55.3, 306.0], [55.4, 306.0], [55.5, 306.0], [55.6, 307.0], [55.7, 307.0], [55.8, 307.0], [55.9, 307.0], [56.0, 308.0], [56.1, 309.0], [56.2, 309.0], [56.3, 309.0], [56.4, 310.0], [56.5, 310.0], [56.6, 310.0], [56.7, 311.0], [56.8, 311.0], [56.9, 312.0], [57.0, 312.0], [57.1, 312.0], [57.2, 313.0], [57.3, 313.0], [57.4, 314.0], [57.5, 314.0], [57.6, 315.0], [57.7, 315.0], [57.8, 316.0], [57.9, 316.0], [58.0, 317.0], [58.1, 318.0], [58.2, 319.0], [58.3, 319.0], [58.4, 320.0], [58.5, 321.0], [58.6, 321.0], [58.7, 322.0], [58.8, 322.0], [58.9, 323.0], [59.0, 324.0], [59.1, 325.0], [59.2, 325.0], [59.3, 326.0], [59.4, 327.0], [59.5, 328.0], [59.6, 328.0], [59.7, 329.0], [59.8, 330.0], [59.9, 330.0], [60.0, 331.0], [60.1, 331.0], [60.2, 332.0], [60.3, 333.0], [60.4, 333.0], [60.5, 334.0], [60.6, 335.0], [60.7, 335.0], [60.8, 336.0], [60.9, 336.0], [61.0, 337.0], [61.1, 337.0], [61.2, 338.0], [61.3, 338.0], [61.4, 339.0], [61.5, 340.0], [61.6, 340.0], [61.7, 341.0], [61.8, 341.0], [61.9, 342.0], [62.0, 343.0], [62.1, 343.0], [62.2, 344.0], [62.3, 345.0], [62.4, 345.0], [62.5, 346.0], [62.6, 347.0], [62.7, 347.0], [62.8, 348.0], [62.9, 348.0], [63.0, 349.0], [63.1, 349.0], [63.2, 350.0], [63.3, 351.0], [63.4, 351.0], [63.5, 352.0], [63.6, 352.0], [63.7, 353.0], [63.8, 353.0], [63.9, 354.0], [64.0, 355.0], [64.1, 356.0], [64.2, 357.0], [64.3, 357.0], [64.4, 358.0], [64.5, 359.0], [64.6, 360.0], [64.7, 360.0], [64.8, 361.0], [64.9, 362.0], [65.0, 363.0], [65.1, 364.0], [65.2, 364.0], [65.3, 365.0], [65.4, 365.0], [65.5, 366.0], [65.6, 367.0], [65.7, 368.0], [65.8, 369.0], [65.9, 370.0], [66.0, 371.0], [66.1, 371.0], [66.2, 372.0], [66.3, 373.0], [66.4, 373.0], [66.5, 374.0], [66.6, 375.0], [66.7, 376.0], [66.8, 376.0], [66.9, 377.0], [67.0, 378.0], [67.1, 378.0], [67.2, 379.0], [67.3, 380.0], [67.4, 380.0], [67.5, 381.0], [67.6, 382.0], [67.7, 383.0], [67.8, 383.0], [67.9, 384.0], [68.0, 385.0], [68.1, 386.0], [68.2, 386.0], [68.3, 387.0], [68.4, 388.0], [68.5, 388.0], [68.6, 389.0], [68.7, 390.0], [68.8, 390.0], [68.9, 391.0], [69.0, 391.0], [69.1, 392.0], [69.2, 393.0], [69.3, 394.0], [69.4, 395.0], [69.5, 395.0], [69.6, 396.0], [69.7, 396.0], [69.8, 397.0], [69.9, 398.0], [70.0, 399.0], [70.1, 400.0], [70.2, 400.0], [70.3, 401.0], [70.4, 402.0], [70.5, 402.0], [70.6, 403.0], [70.7, 404.0], [70.8, 405.0], [70.9, 405.0], [71.0, 406.0], [71.1, 406.0], [71.2, 407.0], [71.3, 407.0], [71.4, 408.0], [71.5, 409.0], [71.6, 409.0], [71.7, 410.0], [71.8, 410.0], [71.9, 411.0], [72.0, 412.0], [72.1, 413.0], [72.2, 413.0], [72.3, 413.0], [72.4, 414.0], [72.5, 415.0], [72.6, 416.0], [72.7, 417.0], [72.8, 417.0], [72.9, 417.0], [73.0, 418.0], [73.1, 419.0], [73.2, 420.0], [73.3, 420.0], [73.4, 421.0], [73.5, 421.0], [73.6, 422.0], [73.7, 422.0], [73.8, 423.0], [73.9, 424.0], [74.0, 424.0], [74.1, 425.0], [74.2, 426.0], [74.3, 426.0], [74.4, 427.0], [74.5, 427.0], [74.6, 428.0], [74.7, 429.0], [74.8, 429.0], [74.9, 430.0], [75.0, 431.0], [75.1, 431.0], [75.2, 432.0], [75.3, 432.0], [75.4, 433.0], [75.5, 433.0], [75.6, 434.0], [75.7, 434.0], [75.8, 435.0], [75.9, 436.0], [76.0, 436.0], [76.1, 437.0], [76.2, 438.0], [76.3, 439.0], [76.4, 439.0], [76.5, 440.0], [76.6, 441.0], [76.7, 442.0], [76.8, 442.0], [76.9, 443.0], [77.0, 443.0], [77.1, 444.0], [77.2, 444.0], [77.3, 446.0], [77.4, 447.0], [77.5, 447.0], [77.6, 448.0], [77.7, 449.0], [77.8, 450.0], [77.9, 451.0], [78.0, 452.0], [78.1, 453.0], [78.2, 454.0], [78.3, 455.0], [78.4, 456.0], [78.5, 457.0], [78.6, 458.0], [78.7, 458.0], [78.8, 459.0], [78.9, 460.0], [79.0, 461.0], [79.1, 463.0], [79.2, 463.0], [79.3, 465.0], [79.4, 465.0], [79.5, 466.0], [79.6, 467.0], [79.7, 468.0], [79.8, 469.0], [79.9, 469.0], [80.0, 471.0], [80.1, 471.0], [80.2, 472.0], [80.3, 473.0], [80.4, 474.0], [80.5, 474.0], [80.6, 475.0], [80.7, 476.0], [80.8, 476.0], [80.9, 477.0], [81.0, 478.0], [81.1, 479.0], [81.2, 479.0], [81.3, 480.0], [81.4, 481.0], [81.5, 481.0], [81.6, 482.0], [81.7, 483.0], [81.8, 484.0], [81.9, 485.0], [82.0, 486.0], [82.1, 486.0], [82.2, 487.0], [82.3, 488.0], [82.4, 488.0], [82.5, 489.0], [82.6, 489.0], [82.7, 490.0], [82.8, 491.0], [82.9, 491.0], [83.0, 492.0], [83.1, 493.0], [83.2, 494.0], [83.3, 494.0], [83.4, 495.0], [83.5, 496.0], [83.6, 496.0], [83.7, 498.0], [83.8, 499.0], [83.9, 500.0], [84.0, 501.0], [84.1, 502.0], [84.2, 503.0], [84.3, 505.0], [84.4, 506.0], [84.5, 506.0], [84.6, 507.0], [84.7, 508.0], [84.8, 509.0], [84.9, 511.0], [85.0, 511.0], [85.1, 513.0], [85.2, 514.0], [85.3, 515.0], [85.4, 517.0], [85.5, 518.0], [85.6, 519.0], [85.7, 519.0], [85.8, 521.0], [85.9, 522.0], [86.0, 523.0], [86.1, 523.0], [86.2, 524.0], [86.3, 525.0], [86.4, 526.0], [86.5, 526.0], [86.6, 527.0], [86.7, 528.0], [86.8, 529.0], [86.9, 530.0], [87.0, 531.0], [87.1, 532.0], [87.2, 533.0], [87.3, 534.0], [87.4, 535.0], [87.5, 537.0], [87.6, 538.0], [87.7, 538.0], [87.8, 539.0], [87.9, 540.0], [88.0, 540.0], [88.1, 541.0], [88.2, 541.0], [88.3, 542.0], [88.4, 543.0], [88.5, 544.0], [88.6, 545.0], [88.7, 546.0], [88.8, 547.0], [88.9, 548.0], [89.0, 549.0], [89.1, 550.0], [89.2, 551.0], [89.3, 551.0], [89.4, 552.0], [89.5, 553.0], [89.6, 554.0], [89.7, 555.0], [89.8, 557.0], [89.9, 557.0], [90.0, 558.0], [90.1, 559.0], [90.2, 561.0], [90.3, 561.0], [90.4, 562.0], [90.5, 563.0], [90.6, 564.0], [90.7, 565.0], [90.8, 567.0], [90.9, 567.0], [91.0, 569.0], [91.1, 569.0], [91.2, 571.0], [91.3, 572.0], [91.4, 573.0], [91.5, 575.0], [91.6, 576.0], [91.7, 578.0], [91.8, 579.0], [91.9, 580.0], [92.0, 581.0], [92.1, 581.0], [92.2, 583.0], [92.3, 584.0], [92.4, 586.0], [92.5, 587.0], [92.6, 588.0], [92.7, 590.0], [92.8, 590.0], [92.9, 592.0], [93.0, 593.0], [93.1, 594.0], [93.2, 595.0], [93.3, 596.0], [93.4, 597.0], [93.5, 598.0], [93.6, 599.0], [93.7, 601.0], [93.8, 602.0], [93.9, 603.0], [94.0, 604.0], [94.1, 606.0], [94.2, 608.0], [94.3, 610.0], [94.4, 611.0], [94.5, 612.0], [94.6, 614.0], [94.7, 616.0], [94.8, 618.0], [94.9, 619.0], [95.0, 620.0], [95.1, 622.0], [95.2, 624.0], [95.3, 625.0], [95.4, 627.0], [95.5, 629.0], [95.6, 631.0], [95.7, 633.0], [95.8, 634.0], [95.9, 637.0], [96.0, 638.0], [96.1, 640.0], [96.2, 642.0], [96.3, 644.0], [96.4, 646.0], [96.5, 647.0], [96.6, 649.0], [96.7, 651.0], [96.8, 653.0], [96.9, 657.0], [97.0, 659.0], [97.1, 662.0], [97.2, 664.0], [97.3, 666.0], [97.4, 669.0], [97.5, 672.0], [97.6, 674.0], [97.7, 679.0], [97.8, 682.0], [97.9, 689.0], [98.0, 696.0], [98.1, 700.0], [98.2, 704.0], [98.3, 712.0], [98.4, 724.0], [98.5, 733.0], [98.6, 744.0], [98.7, 756.0], [98.8, 776.0], [98.9, 863.0], [99.0, 897.0], [99.1, 969.0], [99.2, 986.0], [99.3, 1130.0], [99.4, 1259.0], [99.5, 1429.0], [99.6, 1619.0], [99.7, 1912.0], [99.8, 2117.0], [99.9, 2302.0], [100.0, 2681.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 7193.0, "series": [{"data": [[0.0, 211.0], [600.0, 737.0], [700.0, 131.0], [800.0, 21.0], [900.0, 34.0], [1000.0, 11.0], [1100.0, 12.0], [1200.0, 15.0], [1300.0, 6.0], [1400.0, 9.0], [1500.0, 7.0], [100.0, 1400.0], [1600.0, 10.0], [1700.0, 6.0], [1800.0, 5.0], [1900.0, 4.0], [2000.0, 10.0], [2100.0, 11.0], [2200.0, 8.0], [2300.0, 3.0], [2400.0, 2.0], [2500.0, 6.0], [2600.0, 6.0], [200.0, 7193.0], [300.0, 2764.0], [400.0, 2276.0], [500.0, 1608.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2600.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 78.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13860.0, "series": [{"data": [[0.0, 13860.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2568.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 78.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.247680728163715, "minX": 1.79684256E12, "maxY": 50.0, "series": [{"data": [[1.79684268E12, 49.26150121065375], [1.79684256E12, 46.247680728163715], [1.79684262E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684268E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 74.81250000000001, "minX": 1.0, "maxY": 685.5000000000001, "series": [{"data": [[32.0, 193.5909090909091], [33.0, 317.375], [2.0, 474.0], [34.0, 461.4761904761905], [35.0, 339.3103448275862], [36.0, 246.14285714285717], [37.0, 217.2], [38.0, 230.8], [39.0, 373.14285714285717], [40.0, 498.59999999999997], [41.0, 473.6774193548388], [42.0, 260.69444444444446], [43.0, 265.84375], [44.0, 229.44186046511626], [45.0, 246.34375000000003], [46.0, 330.66666666666663], [47.0, 419.29629629629625], [48.0, 366.2580645161291], [49.0, 318.56666666666666], [3.0, 474.0], [50.0, 356.6746870743863], [4.0, 476.0], [6.0, 477.5], [7.0, 475.0], [9.0, 685.5000000000001], [10.0, 95.33333333333331], [11.0, 74.81250000000001], [12.0, 97.80769230769234], [13.0, 182.0], [14.0, 104.08571428571427], [15.0, 86.52500000000003], [16.0, 86.74285714285715], [1.0, 523.0], [17.0, 101.30769230769229], [18.0, 109.73529411764706], [19.0, 153.0], [20.0, 248.16666666666669], [21.0, 150.87499999999997], [22.0, 159.37500000000006], [23.0, 135.21875], [24.0, 133.94871794871798], [25.0, 157.70967741935488], [26.0, 307.75], [27.0, 411.8], [28.0, 263.59999999999985], [29.0, 218.8965517241379], [30.0, 271.87499999999994], [31.0, 263.96875]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.62734763116445, 348.31061432206343]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 4900.933333333333, "minX": 1.79684256E12, "maxY": 42167.2, "series": [{"data": [[1.79684268E12, 7620.883333333333], [1.79684256E12, 26354.183333333334], [1.79684262E12, 42167.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684268E12, 4900.933333333333], [1.79684256E12, 16948.566666666666], [1.79684262E12, 27118.3]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684268E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 327.9986872333439, "minX": 1.79684256E12, "maxY": 443.60653753026605, "series": [{"data": [[1.79684268E12, 443.60653753026605], [1.79684256E12, 353.25415718536635], [1.79684262E12, 327.9986872333439]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684268E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 327.99299857783603, "minX": 1.79684256E12, "maxY": 443.5998789346245, "series": [{"data": [[1.79684268E12, 443.5998789346245], [1.79684256E12, 353.22562576579634], [1.79684262E12, 327.99299857783603]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684268E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684256E12, "maxY": 1.934535270435851, "series": [{"data": [[1.79684268E12, 0.0], [1.79684256E12, 1.934535270435851], [1.79684262E12, 1.5114320096269533]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684268E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 32.0, "minX": 1.79684256E12, "maxY": 2681.0, "series": [{"data": [[1.79684268E12, 2681.0], [1.79684256E12, 917.0], [1.79684262E12, 1010.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684268E12, 885.4000000000001], [1.79684256E12, 569.0], [1.79684262E12, 544.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684268E12, 2310.4600000000005], [1.79684256E12, 702.0], [1.79684262E12, 691.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684268E12, 1435.6499999999983], [1.79684256E12, 624.0], [1.79684262E12, 601.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684268E12, 165.0], [1.79684256E12, 32.0], [1.79684262E12, 131.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684268E12, 285.0], [1.79684256E12, 307.0], [1.79684262E12, 273.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684268E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 74.0, "minX": 18.0, "maxY": 2370.0, "series": [{"data": [[18.0, 2370.0], [25.0, 2094.0], [26.0, 1586.5], [33.0, 763.0], [43.0, 971.0], [67.0, 661.0], [74.0, 618.0], [79.0, 527.0], [77.0, 557.0], [76.0, 607.5], [78.0, 639.0], [83.0, 596.0], [80.0, 623.0], [85.0, 596.0], [88.0, 582.5], [90.0, 577.0], [93.0, 74.0], [92.0, 528.0], [96.0, 388.0], [98.0, 491.5], [97.0, 457.0], [101.0, 386.0], [100.0, 580.0], [107.0, 472.0], [104.0, 503.5], [106.0, 475.0], [109.0, 165.0], [114.0, 554.5], [112.0, 476.0], [115.0, 396.0], [118.0, 344.5], [119.0, 281.0], [126.0, 508.0], [132.0, 243.5], [128.0, 347.5], [133.0, 380.5], [130.0, 291.0], [129.0, 285.0], [131.0, 442.0], [137.0, 226.0], [138.0, 303.5], [142.0, 380.0], [140.0, 288.5], [136.0, 306.0], [139.0, 331.0], [144.0, 314.0], [147.0, 293.0], [149.0, 285.5], [150.0, 285.0], [146.0, 293.0], [152.0, 311.5], [156.0, 282.5], [157.0, 293.0], [155.0, 276.0], [158.0, 241.5], [161.0, 300.0], [160.0, 243.0], [167.0, 282.0], [166.0, 220.5], [162.0, 229.5], [168.0, 304.5], [175.0, 254.0], [169.0, 264.0], [172.0, 250.0], [173.0, 300.0], [178.0, 86.0], [180.0, 281.0], [183.0, 276.0], [179.0, 257.0], [182.0, 261.0], [191.0, 225.0], [189.0, 229.0], [188.0, 215.0], [186.0, 246.0], [184.0, 248.0], [194.0, 259.0], [199.0, 257.0], [193.0, 231.0], [201.0, 247.5], [202.0, 223.0], [200.0, 235.5], [222.0, 207.5], [240.0, 201.0], [245.0, 184.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 245.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 73.0, "minX": 18.0, "maxY": 2370.0, "series": [{"data": [[18.0, 2370.0], [25.0, 2094.0], [26.0, 1586.5], [33.0, 763.0], [43.0, 971.0], [67.0, 661.0], [74.0, 618.0], [79.0, 527.0], [77.0, 557.0], [76.0, 607.5], [78.0, 639.0], [83.0, 596.0], [80.0, 623.0], [85.0, 596.0], [88.0, 582.5], [90.0, 577.0], [93.0, 73.0], [92.0, 528.0], [96.0, 388.0], [98.0, 491.5], [97.0, 457.0], [101.0, 386.0], [100.0, 580.0], [107.0, 472.0], [104.0, 503.5], [106.0, 475.0], [109.0, 165.0], [114.0, 554.5], [112.0, 476.0], [115.0, 396.0], [118.0, 344.5], [119.0, 281.0], [126.0, 508.0], [132.0, 243.5], [128.0, 347.0], [133.0, 380.5], [130.0, 291.0], [129.0, 285.0], [131.0, 442.0], [137.0, 226.0], [138.0, 303.5], [142.0, 380.0], [140.0, 288.5], [136.0, 306.0], [139.0, 331.0], [144.0, 314.0], [147.0, 293.0], [149.0, 285.5], [150.0, 285.0], [146.0, 293.0], [152.0, 311.5], [156.0, 282.5], [157.0, 293.0], [155.0, 276.0], [158.0, 241.5], [161.0, 300.0], [160.0, 243.0], [167.0, 282.0], [166.0, 220.5], [162.0, 229.5], [168.0, 304.5], [175.0, 254.0], [169.0, 264.0], [172.0, 250.0], [173.0, 300.0], [178.0, 86.0], [180.0, 281.0], [183.0, 276.0], [179.0, 257.0], [182.0, 261.0], [191.0, 225.0], [189.0, 229.0], [188.0, 215.0], [186.0, 246.0], [184.0, 248.0], [194.0, 259.0], [199.0, 257.0], [193.0, 231.0], [201.0, 247.5], [202.0, 223.0], [200.0, 235.5], [222.0, 207.5], [240.0, 201.0], [245.0, 184.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 245.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 26.7, "minX": 1.79684256E12, "maxY": 152.35, "series": [{"data": [[1.79684268E12, 26.7], [1.79684256E12, 96.05], [1.79684262E12, 152.35]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684268E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 27.533333333333335, "minX": 1.79684256E12, "maxY": 152.35, "series": [{"data": [[1.79684268E12, 27.533333333333335], [1.79684256E12, 95.21666666666667], [1.79684262E12, 152.35]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684268E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 27.533333333333335, "minX": 1.79684256E12, "maxY": 152.35, "series": [{"data": [[1.79684268E12, 27.533333333333335], [1.79684256E12, 95.21666666666667], [1.79684262E12, 152.35]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684268E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 27.533333333333335, "minX": 1.79684256E12, "maxY": 152.35, "series": [{"data": [[1.79684268E12, 27.533333333333335], [1.79684256E12, 95.21666666666667], [1.79684262E12, 152.35]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684268E12, "title": "Total Transactions Per Second"}},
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

