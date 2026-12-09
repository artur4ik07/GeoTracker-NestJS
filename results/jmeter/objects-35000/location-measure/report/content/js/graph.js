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
        data: {"result": {"minY": 25.0, "minX": 0.0, "maxY": 1226.0, "series": [{"data": [[0.0, 25.0], [0.1, 39.0], [0.2, 50.0], [0.3, 64.0], [0.4, 71.0], [0.5, 77.0], [0.6, 81.0], [0.7, 86.0], [0.8, 90.0], [0.9, 92.0], [1.0, 96.0], [1.1, 99.0], [1.2, 102.0], [1.3, 106.0], [1.4, 112.0], [1.5, 118.0], [1.6, 123.0], [1.7, 127.0], [1.8, 134.0], [1.9, 140.0], [2.0, 148.0], [2.1, 156.0], [2.2, 161.0], [2.3, 164.0], [2.4, 167.0], [2.5, 168.0], [2.6, 170.0], [2.7, 171.0], [2.8, 172.0], [2.9, 175.0], [3.0, 177.0], [3.1, 179.0], [3.2, 181.0], [3.3, 183.0], [3.4, 185.0], [3.5, 186.0], [3.6, 188.0], [3.7, 189.0], [3.8, 189.0], [3.9, 191.0], [4.0, 191.0], [4.1, 192.0], [4.2, 194.0], [4.3, 194.0], [4.4, 196.0], [4.5, 197.0], [4.6, 198.0], [4.7, 199.0], [4.8, 200.0], [4.9, 201.0], [5.0, 202.0], [5.1, 202.0], [5.2, 203.0], [5.3, 204.0], [5.4, 204.0], [5.5, 205.0], [5.6, 206.0], [5.7, 207.0], [5.8, 207.0], [5.9, 208.0], [6.0, 208.0], [6.1, 209.0], [6.2, 209.0], [6.3, 210.0], [6.4, 210.0], [6.5, 211.0], [6.6, 211.0], [6.7, 212.0], [6.8, 212.0], [6.9, 212.0], [7.0, 213.0], [7.1, 213.0], [7.2, 213.0], [7.3, 214.0], [7.4, 214.0], [7.5, 215.0], [7.6, 215.0], [7.7, 216.0], [7.8, 216.0], [7.9, 217.0], [8.0, 217.0], [8.1, 218.0], [8.2, 218.0], [8.3, 219.0], [8.4, 219.0], [8.5, 219.0], [8.6, 220.0], [8.7, 220.0], [8.8, 221.0], [8.9, 221.0], [9.0, 221.0], [9.1, 222.0], [9.2, 222.0], [9.3, 222.0], [9.4, 223.0], [9.5, 223.0], [9.6, 223.0], [9.7, 224.0], [9.8, 224.0], [9.9, 224.0], [10.0, 225.0], [10.1, 225.0], [10.2, 225.0], [10.3, 226.0], [10.4, 226.0], [10.5, 226.0], [10.6, 227.0], [10.7, 227.0], [10.8, 227.0], [10.9, 228.0], [11.0, 228.0], [11.1, 228.0], [11.2, 229.0], [11.3, 229.0], [11.4, 229.0], [11.5, 229.0], [11.6, 230.0], [11.7, 230.0], [11.8, 230.0], [11.9, 230.0], [12.0, 231.0], [12.1, 231.0], [12.2, 231.0], [12.3, 232.0], [12.4, 232.0], [12.5, 233.0], [12.6, 233.0], [12.7, 233.0], [12.8, 234.0], [12.9, 234.0], [13.0, 234.0], [13.1, 234.0], [13.2, 235.0], [13.3, 235.0], [13.4, 235.0], [13.5, 236.0], [13.6, 236.0], [13.7, 236.0], [13.8, 236.0], [13.9, 236.0], [14.0, 237.0], [14.1, 237.0], [14.2, 237.0], [14.3, 237.0], [14.4, 238.0], [14.5, 238.0], [14.6, 238.0], [14.7, 238.0], [14.8, 238.0], [14.9, 239.0], [15.0, 239.0], [15.1, 239.0], [15.2, 239.0], [15.3, 240.0], [15.4, 240.0], [15.5, 240.0], [15.6, 241.0], [15.7, 241.0], [15.8, 241.0], [15.9, 241.0], [16.0, 241.0], [16.1, 242.0], [16.2, 242.0], [16.3, 242.0], [16.4, 242.0], [16.5, 243.0], [16.6, 243.0], [16.7, 243.0], [16.8, 243.0], [16.9, 244.0], [17.0, 244.0], [17.1, 244.0], [17.2, 244.0], [17.3, 245.0], [17.4, 245.0], [17.5, 245.0], [17.6, 245.0], [17.7, 246.0], [17.8, 246.0], [17.9, 246.0], [18.0, 246.0], [18.1, 247.0], [18.2, 247.0], [18.3, 247.0], [18.4, 247.0], [18.5, 247.0], [18.6, 248.0], [18.7, 248.0], [18.8, 248.0], [18.9, 248.0], [19.0, 248.0], [19.1, 249.0], [19.2, 249.0], [19.3, 249.0], [19.4, 249.0], [19.5, 250.0], [19.6, 250.0], [19.7, 250.0], [19.8, 250.0], [19.9, 250.0], [20.0, 251.0], [20.1, 251.0], [20.2, 251.0], [20.3, 251.0], [20.4, 251.0], [20.5, 251.0], [20.6, 252.0], [20.7, 252.0], [20.8, 252.0], [20.9, 252.0], [21.0, 252.0], [21.1, 253.0], [21.2, 253.0], [21.3, 253.0], [21.4, 253.0], [21.5, 253.0], [21.6, 253.0], [21.7, 254.0], [21.8, 254.0], [21.9, 254.0], [22.0, 254.0], [22.1, 254.0], [22.2, 254.0], [22.3, 255.0], [22.4, 255.0], [22.5, 255.0], [22.6, 255.0], [22.7, 255.0], [22.8, 255.0], [22.9, 256.0], [23.0, 256.0], [23.1, 256.0], [23.2, 256.0], [23.3, 256.0], [23.4, 257.0], [23.5, 257.0], [23.6, 257.0], [23.7, 257.0], [23.8, 257.0], [23.9, 257.0], [24.0, 257.0], [24.1, 258.0], [24.2, 258.0], [24.3, 258.0], [24.4, 258.0], [24.5, 258.0], [24.6, 259.0], [24.7, 259.0], [24.8, 259.0], [24.9, 259.0], [25.0, 259.0], [25.1, 260.0], [25.2, 260.0], [25.3, 260.0], [25.4, 260.0], [25.5, 260.0], [25.6, 260.0], [25.7, 261.0], [25.8, 261.0], [25.9, 261.0], [26.0, 261.0], [26.1, 261.0], [26.2, 262.0], [26.3, 262.0], [26.4, 262.0], [26.5, 262.0], [26.6, 262.0], [26.7, 263.0], [26.8, 263.0], [26.9, 263.0], [27.0, 263.0], [27.1, 263.0], [27.2, 264.0], [27.3, 264.0], [27.4, 264.0], [27.5, 264.0], [27.6, 265.0], [27.7, 265.0], [27.8, 265.0], [27.9, 265.0], [28.0, 265.0], [28.1, 266.0], [28.2, 266.0], [28.3, 266.0], [28.4, 266.0], [28.5, 267.0], [28.6, 267.0], [28.7, 267.0], [28.8, 267.0], [28.9, 267.0], [29.0, 268.0], [29.1, 268.0], [29.2, 268.0], [29.3, 268.0], [29.4, 268.0], [29.5, 269.0], [29.6, 269.0], [29.7, 269.0], [29.8, 269.0], [29.9, 270.0], [30.0, 270.0], [30.1, 270.0], [30.2, 270.0], [30.3, 270.0], [30.4, 271.0], [30.5, 271.0], [30.6, 271.0], [30.7, 271.0], [30.8, 272.0], [30.9, 272.0], [31.0, 272.0], [31.1, 272.0], [31.2, 272.0], [31.3, 273.0], [31.4, 273.0], [31.5, 273.0], [31.6, 273.0], [31.7, 274.0], [31.8, 274.0], [31.9, 274.0], [32.0, 274.0], [32.1, 275.0], [32.2, 275.0], [32.3, 275.0], [32.4, 275.0], [32.5, 276.0], [32.6, 276.0], [32.7, 276.0], [32.8, 276.0], [32.9, 277.0], [33.0, 277.0], [33.1, 277.0], [33.2, 277.0], [33.3, 277.0], [33.4, 278.0], [33.5, 278.0], [33.6, 278.0], [33.7, 278.0], [33.8, 279.0], [33.9, 279.0], [34.0, 279.0], [34.1, 279.0], [34.2, 279.0], [34.3, 279.0], [34.4, 280.0], [34.5, 280.0], [34.6, 280.0], [34.7, 280.0], [34.8, 280.0], [34.9, 281.0], [35.0, 281.0], [35.1, 281.0], [35.2, 281.0], [35.3, 281.0], [35.4, 282.0], [35.5, 282.0], [35.6, 282.0], [35.7, 282.0], [35.8, 283.0], [35.9, 283.0], [36.0, 283.0], [36.1, 283.0], [36.2, 284.0], [36.3, 284.0], [36.4, 284.0], [36.5, 284.0], [36.6, 285.0], [36.7, 285.0], [36.8, 285.0], [36.9, 286.0], [37.0, 286.0], [37.1, 286.0], [37.2, 286.0], [37.3, 286.0], [37.4, 287.0], [37.5, 287.0], [37.6, 287.0], [37.7, 288.0], [37.8, 288.0], [37.9, 288.0], [38.0, 288.0], [38.1, 289.0], [38.2, 289.0], [38.3, 289.0], [38.4, 289.0], [38.5, 290.0], [38.6, 290.0], [38.7, 290.0], [38.8, 291.0], [38.9, 291.0], [39.0, 291.0], [39.1, 291.0], [39.2, 292.0], [39.3, 292.0], [39.4, 292.0], [39.5, 292.0], [39.6, 293.0], [39.7, 293.0], [39.8, 293.0], [39.9, 294.0], [40.0, 294.0], [40.1, 294.0], [40.2, 294.0], [40.3, 295.0], [40.4, 295.0], [40.5, 295.0], [40.6, 295.0], [40.7, 296.0], [40.8, 296.0], [40.9, 296.0], [41.0, 296.0], [41.1, 296.0], [41.2, 297.0], [41.3, 297.0], [41.4, 297.0], [41.5, 298.0], [41.6, 298.0], [41.7, 298.0], [41.8, 298.0], [41.9, 299.0], [42.0, 299.0], [42.1, 299.0], [42.2, 299.0], [42.3, 300.0], [42.4, 300.0], [42.5, 300.0], [42.6, 300.0], [42.7, 301.0], [42.8, 301.0], [42.9, 301.0], [43.0, 301.0], [43.1, 302.0], [43.2, 302.0], [43.3, 302.0], [43.4, 303.0], [43.5, 303.0], [43.6, 303.0], [43.7, 303.0], [43.8, 304.0], [43.9, 304.0], [44.0, 304.0], [44.1, 305.0], [44.2, 305.0], [44.3, 305.0], [44.4, 305.0], [44.5, 306.0], [44.6, 306.0], [44.7, 306.0], [44.8, 306.0], [44.9, 307.0], [45.0, 307.0], [45.1, 307.0], [45.2, 308.0], [45.3, 308.0], [45.4, 308.0], [45.5, 309.0], [45.6, 309.0], [45.7, 309.0], [45.8, 310.0], [45.9, 310.0], [46.0, 311.0], [46.1, 311.0], [46.2, 311.0], [46.3, 312.0], [46.4, 312.0], [46.5, 312.0], [46.6, 312.0], [46.7, 313.0], [46.8, 313.0], [46.9, 313.0], [47.0, 314.0], [47.1, 314.0], [47.2, 315.0], [47.3, 315.0], [47.4, 315.0], [47.5, 316.0], [47.6, 316.0], [47.7, 316.0], [47.8, 317.0], [47.9, 317.0], [48.0, 317.0], [48.1, 318.0], [48.2, 318.0], [48.3, 318.0], [48.4, 319.0], [48.5, 319.0], [48.6, 319.0], [48.7, 320.0], [48.8, 320.0], [48.9, 321.0], [49.0, 321.0], [49.1, 321.0], [49.2, 322.0], [49.3, 322.0], [49.4, 323.0], [49.5, 323.0], [49.6, 323.0], [49.7, 324.0], [49.8, 324.0], [49.9, 325.0], [50.0, 325.0], [50.1, 325.0], [50.2, 326.0], [50.3, 326.0], [50.4, 326.0], [50.5, 327.0], [50.6, 327.0], [50.7, 327.0], [50.8, 328.0], [50.9, 328.0], [51.0, 328.0], [51.1, 329.0], [51.2, 329.0], [51.3, 330.0], [51.4, 330.0], [51.5, 330.0], [51.6, 331.0], [51.7, 331.0], [51.8, 332.0], [51.9, 332.0], [52.0, 332.0], [52.1, 333.0], [52.2, 333.0], [52.3, 334.0], [52.4, 334.0], [52.5, 334.0], [52.6, 335.0], [52.7, 335.0], [52.8, 336.0], [52.9, 336.0], [53.0, 337.0], [53.1, 337.0], [53.2, 337.0], [53.3, 338.0], [53.4, 338.0], [53.5, 339.0], [53.6, 339.0], [53.7, 339.0], [53.8, 340.0], [53.9, 340.0], [54.0, 341.0], [54.1, 341.0], [54.2, 342.0], [54.3, 342.0], [54.4, 342.0], [54.5, 343.0], [54.6, 343.0], [54.7, 344.0], [54.8, 344.0], [54.9, 345.0], [55.0, 345.0], [55.1, 345.0], [55.2, 346.0], [55.3, 347.0], [55.4, 347.0], [55.5, 347.0], [55.6, 348.0], [55.7, 348.0], [55.8, 349.0], [55.9, 349.0], [56.0, 350.0], [56.1, 350.0], [56.2, 351.0], [56.3, 351.0], [56.4, 351.0], [56.5, 352.0], [56.6, 352.0], [56.7, 353.0], [56.8, 353.0], [56.9, 354.0], [57.0, 354.0], [57.1, 355.0], [57.2, 355.0], [57.3, 355.0], [57.4, 356.0], [57.5, 356.0], [57.6, 356.0], [57.7, 357.0], [57.8, 357.0], [57.9, 358.0], [58.0, 358.0], [58.1, 358.0], [58.2, 359.0], [58.3, 359.0], [58.4, 359.0], [58.5, 360.0], [58.6, 360.0], [58.7, 360.0], [58.8, 361.0], [58.9, 361.0], [59.0, 362.0], [59.1, 362.0], [59.2, 362.0], [59.3, 363.0], [59.4, 363.0], [59.5, 364.0], [59.6, 364.0], [59.7, 365.0], [59.8, 365.0], [59.9, 365.0], [60.0, 366.0], [60.1, 366.0], [60.2, 366.0], [60.3, 367.0], [60.4, 367.0], [60.5, 367.0], [60.6, 368.0], [60.7, 368.0], [60.8, 369.0], [60.9, 369.0], [61.0, 369.0], [61.1, 370.0], [61.2, 370.0], [61.3, 371.0], [61.4, 371.0], [61.5, 371.0], [61.6, 372.0], [61.7, 372.0], [61.8, 372.0], [61.9, 373.0], [62.0, 373.0], [62.1, 374.0], [62.2, 374.0], [62.3, 375.0], [62.4, 375.0], [62.5, 376.0], [62.6, 376.0], [62.7, 376.0], [62.8, 377.0], [62.9, 377.0], [63.0, 377.0], [63.1, 378.0], [63.2, 378.0], [63.3, 378.0], [63.4, 379.0], [63.5, 379.0], [63.6, 379.0], [63.7, 380.0], [63.8, 380.0], [63.9, 381.0], [64.0, 381.0], [64.1, 382.0], [64.2, 382.0], [64.3, 382.0], [64.4, 383.0], [64.5, 383.0], [64.6, 383.0], [64.7, 384.0], [64.8, 384.0], [64.9, 385.0], [65.0, 385.0], [65.1, 386.0], [65.2, 386.0], [65.3, 387.0], [65.4, 387.0], [65.5, 387.0], [65.6, 388.0], [65.7, 388.0], [65.8, 389.0], [65.9, 389.0], [66.0, 390.0], [66.1, 391.0], [66.2, 391.0], [66.3, 392.0], [66.4, 392.0], [66.5, 392.0], [66.6, 393.0], [66.7, 393.0], [66.8, 394.0], [66.9, 394.0], [67.0, 395.0], [67.1, 395.0], [67.2, 396.0], [67.3, 396.0], [67.4, 397.0], [67.5, 397.0], [67.6, 398.0], [67.7, 398.0], [67.8, 399.0], [67.9, 400.0], [68.0, 400.0], [68.1, 401.0], [68.2, 401.0], [68.3, 402.0], [68.4, 402.0], [68.5, 402.0], [68.6, 403.0], [68.7, 403.0], [68.8, 404.0], [68.9, 404.0], [69.0, 405.0], [69.1, 406.0], [69.2, 406.0], [69.3, 407.0], [69.4, 407.0], [69.5, 408.0], [69.6, 409.0], [69.7, 409.0], [69.8, 410.0], [69.9, 410.0], [70.0, 411.0], [70.1, 411.0], [70.2, 412.0], [70.3, 412.0], [70.4, 413.0], [70.5, 413.0], [70.6, 413.0], [70.7, 414.0], [70.8, 414.0], [70.9, 415.0], [71.0, 415.0], [71.1, 416.0], [71.2, 416.0], [71.3, 417.0], [71.4, 417.0], [71.5, 417.0], [71.6, 418.0], [71.7, 418.0], [71.8, 419.0], [71.9, 419.0], [72.0, 420.0], [72.1, 420.0], [72.2, 421.0], [72.3, 421.0], [72.4, 422.0], [72.5, 422.0], [72.6, 423.0], [72.7, 423.0], [72.8, 424.0], [72.9, 424.0], [73.0, 425.0], [73.1, 425.0], [73.2, 426.0], [73.3, 426.0], [73.4, 427.0], [73.5, 427.0], [73.6, 428.0], [73.7, 428.0], [73.8, 429.0], [73.9, 429.0], [74.0, 430.0], [74.1, 430.0], [74.2, 431.0], [74.3, 431.0], [74.4, 432.0], [74.5, 433.0], [74.6, 433.0], [74.7, 434.0], [74.8, 435.0], [74.9, 435.0], [75.0, 436.0], [75.1, 436.0], [75.2, 436.0], [75.3, 437.0], [75.4, 437.0], [75.5, 438.0], [75.6, 438.0], [75.7, 439.0], [75.8, 439.0], [75.9, 439.0], [76.0, 440.0], [76.1, 440.0], [76.2, 440.0], [76.3, 441.0], [76.4, 441.0], [76.5, 442.0], [76.6, 442.0], [76.7, 443.0], [76.8, 443.0], [76.9, 443.0], [77.0, 444.0], [77.1, 444.0], [77.2, 445.0], [77.3, 445.0], [77.4, 445.0], [77.5, 446.0], [77.6, 446.0], [77.7, 446.0], [77.8, 447.0], [77.9, 447.0], [78.0, 447.0], [78.1, 448.0], [78.2, 448.0], [78.3, 449.0], [78.4, 449.0], [78.5, 450.0], [78.6, 450.0], [78.7, 451.0], [78.8, 451.0], [78.9, 452.0], [79.0, 452.0], [79.1, 453.0], [79.2, 453.0], [79.3, 453.0], [79.4, 454.0], [79.5, 455.0], [79.6, 455.0], [79.7, 455.0], [79.8, 456.0], [79.9, 456.0], [80.0, 457.0], [80.1, 457.0], [80.2, 457.0], [80.3, 458.0], [80.4, 458.0], [80.5, 459.0], [80.6, 460.0], [80.7, 460.0], [80.8, 460.0], [80.9, 460.0], [81.0, 461.0], [81.1, 461.0], [81.2, 462.0], [81.3, 463.0], [81.4, 463.0], [81.5, 464.0], [81.6, 464.0], [81.7, 465.0], [81.8, 465.0], [81.9, 465.0], [82.0, 466.0], [82.1, 466.0], [82.2, 467.0], [82.3, 467.0], [82.4, 468.0], [82.5, 468.0], [82.6, 469.0], [82.7, 469.0], [82.8, 470.0], [82.9, 471.0], [83.0, 471.0], [83.1, 472.0], [83.2, 472.0], [83.3, 472.0], [83.4, 473.0], [83.5, 474.0], [83.6, 474.0], [83.7, 475.0], [83.8, 475.0], [83.9, 476.0], [84.0, 476.0], [84.1, 477.0], [84.2, 477.0], [84.3, 478.0], [84.4, 478.0], [84.5, 479.0], [84.6, 480.0], [84.7, 480.0], [84.8, 481.0], [84.9, 482.0], [85.0, 482.0], [85.1, 483.0], [85.2, 484.0], [85.3, 484.0], [85.4, 485.0], [85.5, 486.0], [85.6, 487.0], [85.7, 488.0], [85.8, 488.0], [85.9, 489.0], [86.0, 490.0], [86.1, 491.0], [86.2, 492.0], [86.3, 493.0], [86.4, 493.0], [86.5, 494.0], [86.6, 495.0], [86.7, 496.0], [86.8, 497.0], [86.9, 498.0], [87.0, 499.0], [87.1, 500.0], [87.2, 501.0], [87.3, 501.0], [87.4, 502.0], [87.5, 503.0], [87.6, 504.0], [87.7, 505.0], [87.8, 506.0], [87.9, 507.0], [88.0, 507.0], [88.1, 508.0], [88.2, 509.0], [88.3, 510.0], [88.4, 511.0], [88.5, 512.0], [88.6, 513.0], [88.7, 514.0], [88.8, 516.0], [88.9, 517.0], [89.0, 517.0], [89.1, 519.0], [89.2, 520.0], [89.3, 521.0], [89.4, 522.0], [89.5, 523.0], [89.6, 523.0], [89.7, 525.0], [89.8, 526.0], [89.9, 527.0], [90.0, 528.0], [90.1, 529.0], [90.2, 530.0], [90.3, 531.0], [90.4, 532.0], [90.5, 532.0], [90.6, 534.0], [90.7, 534.0], [90.8, 536.0], [90.9, 537.0], [91.0, 538.0], [91.1, 539.0], [91.2, 540.0], [91.3, 541.0], [91.4, 543.0], [91.5, 544.0], [91.6, 545.0], [91.7, 546.0], [91.8, 547.0], [91.9, 548.0], [92.0, 549.0], [92.1, 550.0], [92.2, 551.0], [92.3, 551.0], [92.4, 553.0], [92.5, 554.0], [92.6, 555.0], [92.7, 556.0], [92.8, 557.0], [92.9, 559.0], [93.0, 560.0], [93.1, 561.0], [93.2, 562.0], [93.3, 563.0], [93.4, 564.0], [93.5, 565.0], [93.6, 567.0], [93.7, 568.0], [93.8, 570.0], [93.9, 571.0], [94.0, 572.0], [94.1, 574.0], [94.2, 575.0], [94.3, 577.0], [94.4, 578.0], [94.5, 580.0], [94.6, 581.0], [94.7, 583.0], [94.8, 585.0], [94.9, 587.0], [95.0, 589.0], [95.1, 591.0], [95.2, 592.0], [95.3, 594.0], [95.4, 595.0], [95.5, 597.0], [95.6, 600.0], [95.7, 601.0], [95.8, 603.0], [95.9, 605.0], [96.0, 606.0], [96.1, 607.0], [96.2, 610.0], [96.3, 612.0], [96.4, 614.0], [96.5, 615.0], [96.6, 618.0], [96.7, 620.0], [96.8, 622.0], [96.9, 624.0], [97.0, 626.0], [97.1, 628.0], [97.2, 630.0], [97.3, 631.0], [97.4, 633.0], [97.5, 635.0], [97.6, 638.0], [97.7, 640.0], [97.8, 642.0], [97.9, 645.0], [98.0, 648.0], [98.1, 651.0], [98.2, 654.0], [98.3, 657.0], [98.4, 661.0], [98.5, 665.0], [98.6, 670.0], [98.7, 673.0], [98.8, 682.0], [98.9, 690.0], [99.0, 698.0], [99.1, 706.0], [99.2, 711.0], [99.3, 716.0], [99.4, 722.0], [99.5, 730.0], [99.6, 747.0], [99.7, 759.0], [99.8, 788.0], [99.9, 862.0], [100.0, 1226.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6115.0, "series": [{"data": [[0.0, 181.0], [600.0, 561.0], [700.0, 131.0], [200.0, 6115.0], [800.0, 15.0], [900.0, 7.0], [1000.0, 4.0], [1100.0, 2.0], [300.0, 4190.0], [1200.0, 1.0], [400.0, 3126.0], [100.0, 587.0], [500.0, 1388.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2089.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 14219.0, "series": [{"data": [[0.0, 14219.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2089.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 36.30778974034201, "minX": 1.7968431E12, "maxY": 50.0, "series": [{"data": [[1.79684316E12, 50.0], [1.79684322E12, 49.82199261992622], [1.7968431E12, 36.30778974034201]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684322E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 54.61290322580645, "minX": 3.0, "maxY": 481.40000000000003, "series": [{"data": [[32.0, 308.107142857143], [33.0, 241.3529411764706], [34.0, 206.47058823529414], [35.0, 386.25], [36.0, 393.90909090909093], [37.0, 282.22222222222223], [38.0, 373.2916666666667], [39.0, 295.58064516129025], [40.0, 252.17647058823533], [41.0, 235.49999999999997], [42.0, 247.17142857142858], [43.0, 238.5483870967742], [44.0, 305.1111111111111], [45.0, 435.5199999999999], [46.0, 430.2631578947369], [47.0, 382.52777777777777], [48.0, 287.3513513513513], [49.0, 273.6470588235295], [3.0, 345.0], [50.0, 361.6890131578952], [6.0, 371.25], [8.0, 481.40000000000003], [9.0, 54.61290322580645], [10.0, 89.41176470588235], [11.0, 198.0], [12.0, 123.41666666666666], [13.0, 119.75757575757575], [14.0, 90.5], [15.0, 105.45714285714287], [16.0, 110.53333333333335], [17.0, 145.54545454545453], [18.0, 276.74999999999994], [19.0, 143.625], [20.0, 155.8], [21.0, 142.43589743589746], [22.0, 158.42424242424246], [23.0, 128.12903225806454], [24.0, 209.4705882352941], [25.0, 271.28000000000003], [26.0, 245.57142857142856], [27.0, 187.49999999999997], [28.0, 192.88], [29.0, 234.46666666666667], [30.0, 208.1538461538462], [31.0, 311.15384615384613]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.600318861908015, 352.6430586215342]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 4684.366666666667, "minX": 1.7968431E12, "maxY": 36692.183333333334, "series": [{"data": [[1.79684316E12, 36692.183333333334], [1.79684322E12, 31253.45], [1.7968431E12, 7284.016666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684316E12, 23596.866666666665], [1.79684322E12, 20099.166666666668], [1.7968431E12, 4684.366666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684322E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 280.10259658011387, "minX": 1.7968431E12, "maxY": 376.67412622579803, "series": [{"data": [[1.79684316E12, 376.67412622579803], [1.79684322E12, 341.33653136531433], [1.7968431E12, 280.10259658011387]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684322E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 280.05763141228607, "minX": 1.7968431E12, "maxY": 376.66092532059287, "series": [{"data": [[1.79684316E12, 376.66092532059287], [1.79684322E12, 341.3298892988921], [1.7968431E12, 280.05763141228607]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684322E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968431E12, "maxY": 6.506649778340724, "series": [{"data": [[1.79684316E12, 1.9011817953231067], [1.79684322E12, 0.0], [1.7968431E12, 6.506649778340724]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684322E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 25.0, "minX": 1.7968431E12, "maxY": 1226.0, "series": [{"data": [[1.79684316E12, 1226.0], [1.79684322E12, 814.0], [1.7968431E12, 1012.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684316E12, 549.0], [1.79684322E12, 507.40000000000055], [1.7968431E12, 491.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684316E12, 713.0], [1.79684322E12, 653.2399999999998], [1.7968431E12, 639.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684316E12, 611.25], [1.79684322E12, 560.0], [1.7968431E12, 568.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684316E12, 204.0], [1.79684322E12, 155.0], [1.7968431E12, 25.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684316E12, 349.0], [1.79684322E12, 309.0], [1.7968431E12, 256.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684322E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 50.0, "minX": 38.0, "maxY": 724.0, "series": [{"data": [[38.0, 408.0], [63.0, 50.0], [69.0, 690.0], [72.0, 696.5], [79.0, 613.0], [76.0, 724.0], [80.0, 645.5], [84.0, 533.0], [89.0, 531.0], [91.0, 551.0], [90.0, 532.5], [88.0, 567.5], [95.0, 537.0], [94.0, 479.0], [96.0, 482.5], [101.0, 363.0], [100.0, 499.5], [107.0, 457.0], [105.0, 380.0], [106.0, 487.0], [111.0, 553.0], [109.0, 462.0], [114.0, 122.0], [113.0, 297.0], [112.0, 375.5], [115.0, 384.0], [119.0, 202.0], [118.0, 346.0], [116.0, 490.5], [117.0, 443.0], [120.0, 332.5], [122.0, 388.0], [124.0, 339.5], [127.0, 240.0], [126.0, 445.5], [125.0, 345.0], [129.0, 317.0], [130.0, 365.0], [131.0, 357.0], [135.0, 351.0], [128.0, 390.5], [133.0, 375.0], [132.0, 343.5], [134.0, 380.5], [141.0, 268.0], [136.0, 324.0], [138.0, 359.0], [139.0, 400.0], [140.0, 304.5], [137.0, 357.0], [143.0, 327.0], [150.0, 280.0], [144.0, 378.0], [151.0, 288.0], [148.0, 305.0], [146.0, 260.0], [158.0, 354.0], [159.0, 285.0], [156.0, 297.0], [154.0, 303.0], [157.0, 285.0], [153.0, 288.0], [152.0, 320.5], [165.0, 265.0], [161.0, 279.0], [166.0, 278.5], [168.0, 278.5], [170.0, 258.5], [173.0, 264.0], [172.0, 280.5], [169.0, 292.0], [176.0, 264.0], [180.0, 270.5], [183.0, 257.0], [178.0, 258.0], [179.0, 294.0], [181.0, 212.0], [188.0, 256.0], [189.0, 261.0], [190.0, 288.5], [185.0, 261.0], [198.0, 248.0], [201.0, 239.0], [203.0, 221.0], [200.0, 244.5], [221.0, 189.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 221.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 49.0, "minX": 38.0, "maxY": 724.0, "series": [{"data": [[38.0, 408.0], [63.0, 49.0], [69.0, 690.0], [72.0, 696.5], [79.0, 613.0], [76.0, 724.0], [80.0, 645.5], [84.0, 533.0], [89.0, 531.0], [91.0, 551.0], [90.0, 532.5], [88.0, 567.5], [95.0, 537.0], [94.0, 479.0], [96.0, 482.5], [101.0, 363.0], [100.0, 499.5], [107.0, 457.0], [105.0, 380.0], [106.0, 487.0], [111.0, 553.0], [109.0, 462.0], [114.0, 122.0], [113.0, 297.0], [112.0, 375.5], [115.0, 384.0], [119.0, 202.0], [118.0, 346.0], [116.0, 490.5], [117.0, 443.0], [120.0, 332.5], [122.0, 388.0], [124.0, 339.5], [127.0, 240.0], [126.0, 445.5], [125.0, 345.0], [129.0, 317.0], [130.0, 365.0], [131.0, 357.0], [135.0, 351.0], [128.0, 390.5], [133.0, 375.0], [132.0, 343.5], [134.0, 380.5], [141.0, 268.0], [136.0, 324.0], [138.0, 359.0], [139.0, 400.0], [140.0, 304.5], [137.0, 357.0], [143.0, 327.0], [150.0, 280.0], [144.0, 378.0], [151.0, 288.0], [148.0, 305.0], [146.0, 260.0], [158.0, 354.0], [159.0, 285.0], [156.0, 297.0], [154.0, 303.0], [157.0, 285.0], [153.0, 288.0], [152.0, 320.5], [165.0, 265.0], [161.0, 279.0], [166.0, 278.5], [168.0, 278.5], [170.0, 258.5], [173.0, 264.0], [172.0, 280.5], [169.0, 292.0], [176.0, 264.0], [180.0, 270.5], [183.0, 257.0], [178.0, 258.0], [179.0, 294.0], [181.0, 212.0], [188.0, 256.0], [189.0, 261.0], [190.0, 288.5], [185.0, 261.0], [198.0, 248.0], [201.0, 239.0], [203.0, 221.0], [200.0, 244.5], [221.0, 189.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 221.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 27.15, "minX": 1.7968431E12, "maxY": 132.56666666666666, "series": [{"data": [[1.79684316E12, 132.56666666666666], [1.79684322E12, 112.08333333333333], [1.7968431E12, 27.15]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684322E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 26.316666666666666, "minX": 1.7968431E12, "maxY": 132.56666666666666, "series": [{"data": [[1.79684316E12, 132.56666666666666], [1.79684322E12, 112.91666666666667], [1.7968431E12, 26.316666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684322E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 26.316666666666666, "minX": 1.7968431E12, "maxY": 132.56666666666666, "series": [{"data": [[1.79684316E12, 132.56666666666666], [1.79684322E12, 112.91666666666667], [1.7968431E12, 26.316666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684322E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 26.316666666666666, "minX": 1.7968431E12, "maxY": 132.56666666666666, "series": [{"data": [[1.79684316E12, 132.56666666666666], [1.79684322E12, 112.91666666666667], [1.7968431E12, 26.316666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684322E12, "title": "Total Transactions Per Second"}},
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

