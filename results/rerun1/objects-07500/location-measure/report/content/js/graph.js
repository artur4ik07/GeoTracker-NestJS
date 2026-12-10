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
        data: {"result": {"minY": 28.0, "minX": 0.0, "maxY": 3195.0, "series": [{"data": [[0.0, 28.0], [0.1, 45.0], [0.2, 53.0], [0.3, 61.0], [0.4, 67.0], [0.5, 71.0], [0.6, 75.0], [0.7, 78.0], [0.8, 81.0], [0.9, 86.0], [1.0, 88.0], [1.1, 90.0], [1.2, 93.0], [1.3, 96.0], [1.4, 101.0], [1.5, 106.0], [1.6, 110.0], [1.7, 115.0], [1.8, 123.0], [1.9, 127.0], [2.0, 134.0], [2.1, 141.0], [2.2, 147.0], [2.3, 151.0], [2.4, 155.0], [2.5, 157.0], [2.6, 161.0], [2.7, 163.0], [2.8, 171.0], [2.9, 175.0], [3.0, 178.0], [3.1, 179.0], [3.2, 181.0], [3.3, 183.0], [3.4, 184.0], [3.5, 186.0], [3.6, 188.0], [3.7, 189.0], [3.8, 190.0], [3.9, 191.0], [4.0, 192.0], [4.1, 193.0], [4.2, 194.0], [4.3, 194.0], [4.4, 195.0], [4.5, 196.0], [4.6, 196.0], [4.7, 197.0], [4.8, 197.0], [4.9, 198.0], [5.0, 198.0], [5.1, 199.0], [5.2, 199.0], [5.3, 200.0], [5.4, 200.0], [5.5, 201.0], [5.6, 201.0], [5.7, 202.0], [5.8, 202.0], [5.9, 203.0], [6.0, 203.0], [6.1, 203.0], [6.2, 204.0], [6.3, 204.0], [6.4, 204.0], [6.5, 205.0], [6.6, 205.0], [6.7, 205.0], [6.8, 205.0], [6.9, 206.0], [7.0, 206.0], [7.1, 206.0], [7.2, 207.0], [7.3, 207.0], [7.4, 207.0], [7.5, 208.0], [7.6, 208.0], [7.7, 208.0], [7.8, 208.0], [7.9, 209.0], [8.0, 209.0], [8.1, 209.0], [8.2, 210.0], [8.3, 210.0], [8.4, 210.0], [8.5, 211.0], [8.6, 211.0], [8.7, 211.0], [8.8, 212.0], [8.9, 212.0], [9.0, 212.0], [9.1, 213.0], [9.2, 213.0], [9.3, 213.0], [9.4, 213.0], [9.5, 214.0], [9.6, 214.0], [9.7, 214.0], [9.8, 215.0], [9.9, 215.0], [10.0, 216.0], [10.1, 216.0], [10.2, 216.0], [10.3, 216.0], [10.4, 216.0], [10.5, 217.0], [10.6, 217.0], [10.7, 217.0], [10.8, 218.0], [10.9, 218.0], [11.0, 218.0], [11.1, 219.0], [11.2, 219.0], [11.3, 219.0], [11.4, 219.0], [11.5, 220.0], [11.6, 220.0], [11.7, 220.0], [11.8, 220.0], [11.9, 221.0], [12.0, 221.0], [12.1, 221.0], [12.2, 221.0], [12.3, 222.0], [12.4, 222.0], [12.5, 222.0], [12.6, 223.0], [12.7, 223.0], [12.8, 223.0], [12.9, 223.0], [13.0, 224.0], [13.1, 224.0], [13.2, 224.0], [13.3, 225.0], [13.4, 225.0], [13.5, 225.0], [13.6, 225.0], [13.7, 226.0], [13.8, 226.0], [13.9, 226.0], [14.0, 226.0], [14.1, 227.0], [14.2, 227.0], [14.3, 227.0], [14.4, 227.0], [14.5, 228.0], [14.6, 228.0], [14.7, 228.0], [14.8, 228.0], [14.9, 228.0], [15.0, 229.0], [15.1, 229.0], [15.2, 229.0], [15.3, 229.0], [15.4, 230.0], [15.5, 230.0], [15.6, 230.0], [15.7, 230.0], [15.8, 230.0], [15.9, 231.0], [16.0, 231.0], [16.1, 231.0], [16.2, 232.0], [16.3, 232.0], [16.4, 232.0], [16.5, 232.0], [16.6, 233.0], [16.7, 233.0], [16.8, 233.0], [16.9, 233.0], [17.0, 234.0], [17.1, 234.0], [17.2, 234.0], [17.3, 234.0], [17.4, 234.0], [17.5, 235.0], [17.6, 235.0], [17.7, 235.0], [17.8, 236.0], [17.9, 236.0], [18.0, 236.0], [18.1, 236.0], [18.2, 237.0], [18.3, 237.0], [18.4, 237.0], [18.5, 237.0], [18.6, 237.0], [18.7, 238.0], [18.8, 238.0], [18.9, 238.0], [19.0, 238.0], [19.1, 239.0], [19.2, 239.0], [19.3, 239.0], [19.4, 239.0], [19.5, 240.0], [19.6, 240.0], [19.7, 240.0], [19.8, 240.0], [19.9, 240.0], [20.0, 241.0], [20.1, 241.0], [20.2, 241.0], [20.3, 241.0], [20.4, 242.0], [20.5, 242.0], [20.6, 242.0], [20.7, 242.0], [20.8, 242.0], [20.9, 243.0], [21.0, 243.0], [21.1, 243.0], [21.2, 243.0], [21.3, 244.0], [21.4, 244.0], [21.5, 244.0], [21.6, 244.0], [21.7, 245.0], [21.8, 245.0], [21.9, 245.0], [22.0, 245.0], [22.1, 246.0], [22.2, 246.0], [22.3, 246.0], [22.4, 246.0], [22.5, 247.0], [22.6, 247.0], [22.7, 247.0], [22.8, 247.0], [22.9, 247.0], [23.0, 248.0], [23.1, 248.0], [23.2, 248.0], [23.3, 248.0], [23.4, 249.0], [23.5, 249.0], [23.6, 249.0], [23.7, 249.0], [23.8, 250.0], [23.9, 250.0], [24.0, 250.0], [24.1, 250.0], [24.2, 251.0], [24.3, 251.0], [24.4, 251.0], [24.5, 252.0], [24.6, 252.0], [24.7, 252.0], [24.8, 252.0], [24.9, 253.0], [25.0, 253.0], [25.1, 253.0], [25.2, 253.0], [25.3, 253.0], [25.4, 254.0], [25.5, 254.0], [25.6, 254.0], [25.7, 254.0], [25.8, 255.0], [25.9, 255.0], [26.0, 255.0], [26.1, 256.0], [26.2, 256.0], [26.3, 256.0], [26.4, 256.0], [26.5, 256.0], [26.6, 257.0], [26.7, 257.0], [26.8, 257.0], [26.9, 257.0], [27.0, 258.0], [27.1, 258.0], [27.2, 258.0], [27.3, 259.0], [27.4, 259.0], [27.5, 259.0], [27.6, 259.0], [27.7, 260.0], [27.8, 260.0], [27.9, 260.0], [28.0, 260.0], [28.1, 260.0], [28.2, 261.0], [28.3, 261.0], [28.4, 261.0], [28.5, 262.0], [28.6, 262.0], [28.7, 262.0], [28.8, 262.0], [28.9, 262.0], [29.0, 263.0], [29.1, 263.0], [29.2, 263.0], [29.3, 264.0], [29.4, 264.0], [29.5, 264.0], [29.6, 265.0], [29.7, 265.0], [29.8, 265.0], [29.9, 265.0], [30.0, 266.0], [30.1, 266.0], [30.2, 266.0], [30.3, 266.0], [30.4, 267.0], [30.5, 267.0], [30.6, 267.0], [30.7, 268.0], [30.8, 268.0], [30.9, 268.0], [31.0, 268.0], [31.1, 269.0], [31.2, 269.0], [31.3, 269.0], [31.4, 269.0], [31.5, 270.0], [31.6, 270.0], [31.7, 270.0], [31.8, 270.0], [31.9, 271.0], [32.0, 271.0], [32.1, 271.0], [32.2, 271.0], [32.3, 272.0], [32.4, 272.0], [32.5, 272.0], [32.6, 272.0], [32.7, 272.0], [32.8, 273.0], [32.9, 273.0], [33.0, 273.0], [33.1, 274.0], [33.2, 274.0], [33.3, 274.0], [33.4, 274.0], [33.5, 275.0], [33.6, 275.0], [33.7, 275.0], [33.8, 275.0], [33.9, 276.0], [34.0, 276.0], [34.1, 276.0], [34.2, 276.0], [34.3, 277.0], [34.4, 277.0], [34.5, 277.0], [34.6, 277.0], [34.7, 278.0], [34.8, 278.0], [34.9, 278.0], [35.0, 278.0], [35.1, 279.0], [35.2, 279.0], [35.3, 279.0], [35.4, 279.0], [35.5, 280.0], [35.6, 280.0], [35.7, 280.0], [35.8, 281.0], [35.9, 281.0], [36.0, 281.0], [36.1, 281.0], [36.2, 282.0], [36.3, 282.0], [36.4, 282.0], [36.5, 282.0], [36.6, 283.0], [36.7, 283.0], [36.8, 283.0], [36.9, 283.0], [37.0, 283.0], [37.1, 284.0], [37.2, 284.0], [37.3, 284.0], [37.4, 284.0], [37.5, 285.0], [37.6, 285.0], [37.7, 285.0], [37.8, 285.0], [37.9, 286.0], [38.0, 286.0], [38.1, 286.0], [38.2, 286.0], [38.3, 286.0], [38.4, 287.0], [38.5, 287.0], [38.6, 287.0], [38.7, 287.0], [38.8, 287.0], [38.9, 288.0], [39.0, 288.0], [39.1, 288.0], [39.2, 288.0], [39.3, 288.0], [39.4, 289.0], [39.5, 289.0], [39.6, 289.0], [39.7, 290.0], [39.8, 290.0], [39.9, 290.0], [40.0, 290.0], [40.1, 291.0], [40.2, 291.0], [40.3, 291.0], [40.4, 291.0], [40.5, 291.0], [40.6, 292.0], [40.7, 292.0], [40.8, 292.0], [40.9, 292.0], [41.0, 293.0], [41.1, 293.0], [41.2, 293.0], [41.3, 293.0], [41.4, 294.0], [41.5, 294.0], [41.6, 294.0], [41.7, 294.0], [41.8, 295.0], [41.9, 295.0], [42.0, 295.0], [42.1, 296.0], [42.2, 296.0], [42.3, 296.0], [42.4, 296.0], [42.5, 297.0], [42.6, 297.0], [42.7, 297.0], [42.8, 298.0], [42.9, 298.0], [43.0, 298.0], [43.1, 298.0], [43.2, 299.0], [43.3, 299.0], [43.4, 299.0], [43.5, 300.0], [43.6, 300.0], [43.7, 300.0], [43.8, 301.0], [43.9, 301.0], [44.0, 301.0], [44.1, 301.0], [44.2, 301.0], [44.3, 302.0], [44.4, 302.0], [44.5, 302.0], [44.6, 303.0], [44.7, 303.0], [44.8, 303.0], [44.9, 303.0], [45.0, 304.0], [45.1, 304.0], [45.2, 304.0], [45.3, 304.0], [45.4, 305.0], [45.5, 305.0], [45.6, 305.0], [45.7, 306.0], [45.8, 306.0], [45.9, 306.0], [46.0, 307.0], [46.1, 307.0], [46.2, 307.0], [46.3, 308.0], [46.4, 308.0], [46.5, 308.0], [46.6, 308.0], [46.7, 309.0], [46.8, 309.0], [46.9, 309.0], [47.0, 310.0], [47.1, 310.0], [47.2, 311.0], [47.3, 311.0], [47.4, 311.0], [47.5, 311.0], [47.6, 312.0], [47.7, 312.0], [47.8, 312.0], [47.9, 312.0], [48.0, 313.0], [48.1, 313.0], [48.2, 313.0], [48.3, 314.0], [48.4, 314.0], [48.5, 314.0], [48.6, 315.0], [48.7, 315.0], [48.8, 315.0], [48.9, 316.0], [49.0, 316.0], [49.1, 316.0], [49.2, 316.0], [49.3, 316.0], [49.4, 317.0], [49.5, 317.0], [49.6, 317.0], [49.7, 318.0], [49.8, 318.0], [49.9, 318.0], [50.0, 319.0], [50.1, 319.0], [50.2, 319.0], [50.3, 320.0], [50.4, 320.0], [50.5, 321.0], [50.6, 321.0], [50.7, 321.0], [50.8, 322.0], [50.9, 322.0], [51.0, 322.0], [51.1, 323.0], [51.2, 323.0], [51.3, 323.0], [51.4, 324.0], [51.5, 324.0], [51.6, 324.0], [51.7, 325.0], [51.8, 325.0], [51.9, 325.0], [52.0, 326.0], [52.1, 326.0], [52.2, 327.0], [52.3, 327.0], [52.4, 327.0], [52.5, 327.0], [52.6, 328.0], [52.7, 328.0], [52.8, 329.0], [52.9, 329.0], [53.0, 329.0], [53.1, 329.0], [53.2, 330.0], [53.3, 330.0], [53.4, 330.0], [53.5, 331.0], [53.6, 331.0], [53.7, 331.0], [53.8, 332.0], [53.9, 332.0], [54.0, 332.0], [54.1, 333.0], [54.2, 333.0], [54.3, 333.0], [54.4, 334.0], [54.5, 334.0], [54.6, 334.0], [54.7, 335.0], [54.8, 335.0], [54.9, 335.0], [55.0, 336.0], [55.1, 336.0], [55.2, 337.0], [55.3, 337.0], [55.4, 337.0], [55.5, 338.0], [55.6, 338.0], [55.7, 338.0], [55.8, 339.0], [55.9, 339.0], [56.0, 339.0], [56.1, 340.0], [56.2, 340.0], [56.3, 340.0], [56.4, 341.0], [56.5, 341.0], [56.6, 342.0], [56.7, 342.0], [56.8, 343.0], [56.9, 343.0], [57.0, 343.0], [57.1, 344.0], [57.2, 344.0], [57.3, 345.0], [57.4, 345.0], [57.5, 345.0], [57.6, 346.0], [57.7, 346.0], [57.8, 347.0], [57.9, 347.0], [58.0, 348.0], [58.1, 348.0], [58.2, 348.0], [58.3, 349.0], [58.4, 350.0], [58.5, 350.0], [58.6, 350.0], [58.7, 351.0], [58.8, 351.0], [58.9, 351.0], [59.0, 352.0], [59.1, 352.0], [59.2, 352.0], [59.3, 352.0], [59.4, 353.0], [59.5, 353.0], [59.6, 354.0], [59.7, 354.0], [59.8, 354.0], [59.9, 355.0], [60.0, 356.0], [60.1, 356.0], [60.2, 356.0], [60.3, 357.0], [60.4, 357.0], [60.5, 358.0], [60.6, 358.0], [60.7, 359.0], [60.8, 359.0], [60.9, 360.0], [61.0, 360.0], [61.1, 360.0], [61.2, 361.0], [61.3, 361.0], [61.4, 362.0], [61.5, 362.0], [61.6, 362.0], [61.7, 362.0], [61.8, 363.0], [61.9, 363.0], [62.0, 364.0], [62.1, 364.0], [62.2, 365.0], [62.3, 365.0], [62.4, 366.0], [62.5, 366.0], [62.6, 367.0], [62.7, 367.0], [62.8, 368.0], [62.9, 368.0], [63.0, 368.0], [63.1, 369.0], [63.2, 370.0], [63.3, 370.0], [63.4, 370.0], [63.5, 371.0], [63.6, 371.0], [63.7, 372.0], [63.8, 372.0], [63.9, 373.0], [64.0, 373.0], [64.1, 374.0], [64.2, 374.0], [64.3, 374.0], [64.4, 375.0], [64.5, 375.0], [64.6, 376.0], [64.7, 376.0], [64.8, 376.0], [64.9, 377.0], [65.0, 377.0], [65.1, 378.0], [65.2, 378.0], [65.3, 379.0], [65.4, 380.0], [65.5, 380.0], [65.6, 381.0], [65.7, 381.0], [65.8, 382.0], [65.9, 383.0], [66.0, 383.0], [66.1, 384.0], [66.2, 384.0], [66.3, 385.0], [66.4, 385.0], [66.5, 386.0], [66.6, 386.0], [66.7, 387.0], [66.8, 388.0], [66.9, 388.0], [67.0, 388.0], [67.1, 389.0], [67.2, 389.0], [67.3, 390.0], [67.4, 390.0], [67.5, 391.0], [67.6, 391.0], [67.7, 392.0], [67.8, 392.0], [67.9, 393.0], [68.0, 393.0], [68.1, 394.0], [68.2, 394.0], [68.3, 395.0], [68.4, 395.0], [68.5, 395.0], [68.6, 396.0], [68.7, 396.0], [68.8, 397.0], [68.9, 397.0], [69.0, 398.0], [69.1, 398.0], [69.2, 399.0], [69.3, 399.0], [69.4, 400.0], [69.5, 400.0], [69.6, 401.0], [69.7, 401.0], [69.8, 402.0], [69.9, 402.0], [70.0, 403.0], [70.1, 403.0], [70.2, 404.0], [70.3, 405.0], [70.4, 405.0], [70.5, 406.0], [70.6, 407.0], [70.7, 407.0], [70.8, 408.0], [70.9, 408.0], [71.0, 409.0], [71.1, 410.0], [71.2, 410.0], [71.3, 411.0], [71.4, 412.0], [71.5, 412.0], [71.6, 413.0], [71.7, 413.0], [71.8, 414.0], [71.9, 414.0], [72.0, 415.0], [72.1, 416.0], [72.2, 417.0], [72.3, 417.0], [72.4, 418.0], [72.5, 418.0], [72.6, 419.0], [72.7, 419.0], [72.8, 419.0], [72.9, 420.0], [73.0, 421.0], [73.1, 421.0], [73.2, 422.0], [73.3, 423.0], [73.4, 423.0], [73.5, 424.0], [73.6, 425.0], [73.7, 425.0], [73.8, 426.0], [73.9, 426.0], [74.0, 427.0], [74.1, 427.0], [74.2, 428.0], [74.3, 429.0], [74.4, 429.0], [74.5, 430.0], [74.6, 430.0], [74.7, 431.0], [74.8, 431.0], [74.9, 432.0], [75.0, 433.0], [75.1, 433.0], [75.2, 434.0], [75.3, 434.0], [75.4, 435.0], [75.5, 435.0], [75.6, 435.0], [75.7, 436.0], [75.8, 436.0], [75.9, 437.0], [76.0, 438.0], [76.1, 439.0], [76.2, 439.0], [76.3, 440.0], [76.4, 440.0], [76.5, 441.0], [76.6, 442.0], [76.7, 442.0], [76.8, 443.0], [76.9, 443.0], [77.0, 444.0], [77.1, 445.0], [77.2, 446.0], [77.3, 446.0], [77.4, 447.0], [77.5, 448.0], [77.6, 448.0], [77.7, 449.0], [77.8, 449.0], [77.9, 450.0], [78.0, 451.0], [78.1, 451.0], [78.2, 452.0], [78.3, 453.0], [78.4, 453.0], [78.5, 454.0], [78.6, 455.0], [78.7, 455.0], [78.8, 456.0], [78.9, 456.0], [79.0, 457.0], [79.1, 458.0], [79.2, 458.0], [79.3, 458.0], [79.4, 459.0], [79.5, 460.0], [79.6, 461.0], [79.7, 462.0], [79.8, 462.0], [79.9, 463.0], [80.0, 464.0], [80.1, 465.0], [80.2, 465.0], [80.3, 466.0], [80.4, 467.0], [80.5, 467.0], [80.6, 468.0], [80.7, 469.0], [80.8, 470.0], [80.9, 470.0], [81.0, 471.0], [81.1, 471.0], [81.2, 472.0], [81.3, 472.0], [81.4, 472.0], [81.5, 473.0], [81.6, 474.0], [81.7, 474.0], [81.8, 475.0], [81.9, 475.0], [82.0, 476.0], [82.1, 476.0], [82.2, 477.0], [82.3, 478.0], [82.4, 478.0], [82.5, 478.0], [82.6, 479.0], [82.7, 479.0], [82.8, 480.0], [82.9, 481.0], [83.0, 481.0], [83.1, 482.0], [83.2, 482.0], [83.3, 483.0], [83.4, 484.0], [83.5, 484.0], [83.6, 485.0], [83.7, 485.0], [83.8, 486.0], [83.9, 486.0], [84.0, 487.0], [84.1, 488.0], [84.2, 489.0], [84.3, 489.0], [84.4, 490.0], [84.5, 491.0], [84.6, 491.0], [84.7, 492.0], [84.8, 493.0], [84.9, 493.0], [85.0, 494.0], [85.1, 495.0], [85.2, 495.0], [85.3, 496.0], [85.4, 497.0], [85.5, 498.0], [85.6, 498.0], [85.7, 499.0], [85.8, 500.0], [85.9, 501.0], [86.0, 501.0], [86.1, 502.0], [86.2, 503.0], [86.3, 503.0], [86.4, 504.0], [86.5, 504.0], [86.6, 505.0], [86.7, 506.0], [86.8, 507.0], [86.9, 507.0], [87.0, 508.0], [87.1, 509.0], [87.2, 509.0], [87.3, 510.0], [87.4, 511.0], [87.5, 512.0], [87.6, 513.0], [87.7, 514.0], [87.8, 516.0], [87.9, 517.0], [88.0, 518.0], [88.1, 519.0], [88.2, 520.0], [88.3, 520.0], [88.4, 521.0], [88.5, 522.0], [88.6, 523.0], [88.7, 524.0], [88.8, 525.0], [88.9, 526.0], [89.0, 527.0], [89.1, 528.0], [89.2, 530.0], [89.3, 531.0], [89.4, 532.0], [89.5, 533.0], [89.6, 535.0], [89.7, 535.0], [89.8, 537.0], [89.9, 538.0], [90.0, 539.0], [90.1, 540.0], [90.2, 541.0], [90.3, 541.0], [90.4, 542.0], [90.5, 543.0], [90.6, 544.0], [90.7, 545.0], [90.8, 546.0], [90.9, 547.0], [91.0, 548.0], [91.1, 549.0], [91.2, 551.0], [91.3, 553.0], [91.4, 554.0], [91.5, 556.0], [91.6, 558.0], [91.7, 559.0], [91.8, 560.0], [91.9, 561.0], [92.0, 562.0], [92.1, 563.0], [92.2, 565.0], [92.3, 566.0], [92.4, 567.0], [92.5, 569.0], [92.6, 570.0], [92.7, 571.0], [92.8, 572.0], [92.9, 573.0], [93.0, 575.0], [93.1, 577.0], [93.2, 579.0], [93.3, 581.0], [93.4, 583.0], [93.5, 586.0], [93.6, 588.0], [93.7, 589.0], [93.8, 590.0], [93.9, 591.0], [94.0, 593.0], [94.1, 595.0], [94.2, 597.0], [94.3, 599.0], [94.4, 600.0], [94.5, 602.0], [94.6, 604.0], [94.7, 607.0], [94.8, 608.0], [94.9, 611.0], [95.0, 613.0], [95.1, 615.0], [95.2, 616.0], [95.3, 617.0], [95.4, 619.0], [95.5, 620.0], [95.6, 622.0], [95.7, 624.0], [95.8, 627.0], [95.9, 629.0], [96.0, 630.0], [96.1, 634.0], [96.2, 635.0], [96.3, 638.0], [96.4, 640.0], [96.5, 644.0], [96.6, 648.0], [96.7, 650.0], [96.8, 655.0], [96.9, 659.0], [97.0, 664.0], [97.1, 671.0], [97.2, 677.0], [97.3, 684.0], [97.4, 690.0], [97.5, 697.0], [97.6, 702.0], [97.7, 705.0], [97.8, 708.0], [97.9, 713.0], [98.0, 716.0], [98.1, 721.0], [98.2, 728.0], [98.3, 738.0], [98.4, 744.0], [98.5, 749.0], [98.6, 756.0], [98.7, 763.0], [98.8, 774.0], [98.9, 815.0], [99.0, 847.0], [99.1, 890.0], [99.2, 946.0], [99.3, 1038.0], [99.4, 1244.0], [99.5, 1726.0], [99.6, 2151.0], [99.7, 2544.0], [99.8, 2724.0], [99.9, 2993.0], [100.0, 3195.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6079.0, "series": [{"data": [[0.0, 217.0], [600.0, 512.0], [700.0, 208.0], [800.0, 40.0], [900.0, 27.0], [1000.0, 9.0], [1100.0, 5.0], [1200.0, 8.0], [1400.0, 5.0], [1500.0, 5.0], [100.0, 616.0], [1600.0, 2.0], [1700.0, 4.0], [1800.0, 2.0], [1900.0, 5.0], [2000.0, 5.0], [2100.0, 3.0], [2200.0, 5.0], [2300.0, 5.0], [2400.0, 1.0], [2500.0, 6.0], [2600.0, 11.0], [2800.0, 3.0], [2700.0, 11.0], [2900.0, 4.0], [3000.0, 10.0], [3100.0, 5.0], [200.0, 6079.0], [300.0, 4109.0], [400.0, 2617.0], [500.0, 1362.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 87.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13655.0, "series": [{"data": [[0.0, 13655.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2159.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 87.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 42.83748403575987, "minX": 1.79685222E12, "maxY": 50.0, "series": [{"data": [[1.79685234E12, 49.76056338028169], [1.79685222E12, 42.83748403575987], [1.79685228E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685234E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 83.45833333333334, "minX": 1.0, "maxY": 697.0, "series": [{"data": [[2.0, 657.0], [3.0, 677.0], [4.0, 681.0], [6.0, 697.0], [7.0, 409.75], [8.0, 175.95454545454544], [9.0, 83.45833333333334], [10.0, 184.4], [11.0, 208.07692307692307], [12.0, 207.68750000000003], [13.0, 135.8846153846154], [14.0, 92.51428571428573], [15.0, 96.02702702702703], [16.0, 130.13636363636363], [17.0, 258.85714285714283], [18.0, 164.37499999999997], [19.0, 103.23076923076923], [20.0, 140.0], [21.0, 171.62162162162164], [22.0, 113.36585365853658], [23.0, 211.09090909090907], [24.0, 320.6190476190477], [25.0, 229.86206896551727], [26.0, 164.37142857142854], [27.0, 168.33333333333334], [28.0, 186.37837837837841], [29.0, 212.46666666666664], [30.0, 362.6666666666667], [31.0, 500.71428571428584], [32.0, 283.99999999999994], [33.0, 283.03846153846155], [34.0, 237.1290322580645], [35.0, 204.49999999999997], [36.0, 335.0], [37.0, 401.00000000000006], [38.0, 250.99999999999997], [39.0, 224.94871794871796], [40.0, 198.64999999999992], [41.0, 226.13888888888886], [42.0, 260.15789473684214], [43.0, 408.6842105263158], [44.0, 415.9666666666667], [45.0, 312.55555555555554], [46.0, 348.08], [47.0, 319.775], [48.0, 299.10526315789474], [49.0, 421.0], [50.0, 372.12573514500116], [1.0, 644.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.512231935098484, 362.15080812527395]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 9291.6, "minX": 1.79685222E12, "maxY": 35321.916666666664, "series": [{"data": [[1.79685234E12, 23582.733333333334], [1.79685222E12, 14449.616666666667], [1.79685228E12, 35321.916666666664]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685234E12, 15165.6], [1.79685222E12, 9291.6], [1.79685228E12, 22715.766666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685234E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 320.3575899843503, "minX": 1.79685222E12, "maxY": 390.8047538200332, "series": [{"data": [[1.79685234E12, 320.3575899843503], [1.79685222E12, 360.31289910600276], [1.79685228E12, 390.8047538200332]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685234E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 320.3525039123618, "minX": 1.79685222E12, "maxY": 390.7893430847591, "series": [{"data": [[1.79685234E12, 320.3525039123618], [1.79685222E12, 360.27809706257983], [1.79685228E12, 390.7893430847591]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685234E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685222E12, "maxY": 3.4696679438058715, "series": [{"data": [[1.79685234E12, 0.0], [1.79685222E12, 3.4696679438058715], [1.79685228E12, 1.6130338252579353]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685234E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 28.0, "minX": 1.79685222E12, "maxY": 3195.0, "series": [{"data": [[1.79685234E12, 744.0], [1.79685222E12, 984.0], [1.79685228E12, 3195.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685234E12, 487.6999999999998], [1.79685222E12, 575.7000000000003], [1.79685228E12, 547.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685234E12, 632.8699999999999], [1.79685222E12, 859.7000000000007], [1.79685228E12, 1800.0600000000031]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685234E12, 544.0], [1.79685222E12, 647.0], [1.79685228E12, 641.0999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685234E12, 180.0], [1.79685222E12, 28.0], [1.79685228E12, 151.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685234E12, 282.0], [1.79685222E12, 347.0], [1.79685228E12, 329.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685234E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 50.0, "minX": 16.0, "maxY": 2997.0, "series": [{"data": [[16.0, 2997.0], [17.0, 1991.5], [27.0, 2768.0], [31.0, 648.0], [40.0, 50.0], [55.0, 716.0], [68.0, 581.0], [83.0, 405.0], [81.0, 479.0], [89.0, 560.0], [88.0, 690.0], [91.0, 601.0], [93.0, 395.0], [95.0, 503.5], [94.0, 621.0], [97.0, 323.5], [96.0, 470.5], [99.0, 617.0], [101.0, 257.0], [103.0, 478.0], [100.0, 478.5], [104.0, 503.0], [106.0, 406.0], [105.0, 513.0], [109.0, 437.0], [110.0, 440.0], [115.0, 365.5], [113.0, 303.0], [119.0, 326.0], [116.0, 499.0], [122.0, 337.5], [120.0, 440.5], [127.0, 367.0], [126.0, 370.0], [125.0, 352.5], [130.0, 278.0], [128.0, 341.0], [134.0, 398.5], [129.0, 340.0], [141.0, 307.0], [137.0, 286.0], [139.0, 288.0], [142.0, 282.5], [147.0, 307.0], [144.0, 324.0], [146.0, 292.0], [148.0, 327.5], [145.0, 340.0], [151.0, 321.0], [154.0, 321.0], [158.0, 321.0], [152.0, 292.0], [157.0, 322.0], [153.0, 329.0], [156.0, 284.5], [167.0, 287.0], [161.0, 256.0], [164.0, 246.5], [162.0, 310.5], [165.0, 294.0], [160.0, 329.5], [163.0, 264.0], [166.0, 274.5], [173.0, 267.0], [170.0, 229.0], [183.0, 250.0], [176.0, 284.0], [177.0, 247.0], [182.0, 256.5], [178.0, 272.5], [180.0, 277.0], [179.0, 233.0], [191.0, 275.0], [185.0, 207.0], [192.0, 243.0], [198.0, 224.0], [196.0, 219.0], [201.0, 234.0], [210.0, 231.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 210.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 50.0, "minX": 16.0, "maxY": 2997.0, "series": [{"data": [[16.0, 2997.0], [17.0, 1991.5], [27.0, 2768.0], [31.0, 648.0], [40.0, 50.0], [55.0, 716.0], [68.0, 581.0], [83.0, 405.0], [81.0, 479.0], [89.0, 560.0], [88.0, 690.0], [91.0, 601.0], [93.0, 395.0], [95.0, 503.5], [94.0, 621.0], [97.0, 323.5], [96.0, 470.5], [99.0, 617.0], [101.0, 257.0], [103.0, 477.0], [100.0, 478.5], [104.0, 503.0], [106.0, 406.0], [105.0, 513.0], [109.0, 437.0], [110.0, 440.0], [115.0, 365.5], [113.0, 303.0], [119.0, 326.0], [116.0, 499.0], [122.0, 337.5], [120.0, 440.5], [127.0, 367.0], [126.0, 370.0], [125.0, 352.5], [130.0, 278.0], [128.0, 341.0], [134.0, 398.5], [129.0, 340.0], [141.0, 307.0], [137.0, 286.0], [139.0, 288.0], [142.0, 282.5], [147.0, 307.0], [144.0, 324.0], [146.0, 292.0], [148.0, 327.5], [145.0, 340.0], [151.0, 321.0], [154.0, 321.0], [158.0, 321.0], [152.0, 292.0], [157.0, 322.0], [153.0, 329.0], [156.0, 284.5], [167.0, 287.0], [161.0, 256.0], [164.0, 246.5], [162.0, 310.5], [165.0, 294.0], [160.0, 329.0], [163.0, 264.0], [166.0, 274.5], [173.0, 267.0], [170.0, 229.0], [183.0, 250.0], [176.0, 284.0], [177.0, 247.0], [182.0, 256.5], [178.0, 272.5], [180.0, 277.0], [179.0, 233.0], [191.0, 275.0], [185.0, 207.0], [192.0, 243.0], [198.0, 224.0], [196.0, 219.0], [201.0, 234.0], [210.0, 231.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 210.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 53.03333333333333, "minX": 1.79685222E12, "maxY": 127.61666666666666, "series": [{"data": [[1.79685234E12, 84.36666666666666], [1.79685222E12, 53.03333333333333], [1.79685228E12, 127.61666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685234E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 52.2, "minX": 1.79685222E12, "maxY": 127.61666666666666, "series": [{"data": [[1.79685234E12, 85.2], [1.79685222E12, 52.2], [1.79685228E12, 127.61666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685234E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 52.2, "minX": 1.79685222E12, "maxY": 127.61666666666666, "series": [{"data": [[1.79685234E12, 85.2], [1.79685222E12, 52.2], [1.79685228E12, 127.61666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685234E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 52.2, "minX": 1.79685222E12, "maxY": 127.61666666666666, "series": [{"data": [[1.79685234E12, 85.2], [1.79685222E12, 52.2], [1.79685228E12, 127.61666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685234E12, "title": "Total Transactions Per Second"}},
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

